/**
 * Checks that the built library still works with the oldest Angular it declares support for.
 *
 * The workspace builds and tests with the latest Angular only, so nothing else notices when the
 * library starts to rely on a newer API (as `ngSignal` did with `input()` and `linkedSignal()` in
 * 22.1.0). All the directives ship in one bundle, so such an API breaks every consumer on an older
 * Angular, not only the ones that use the new directive.
 *
 * The minimum is read from the `@angular/core` peer dependency of the library (`>=16.0.0`), and
 * exactly that version is installed in a temporary folder. Then, for each bundle in `dist/`:
 *   1. the Angular linker of that version links it: it refuses a declaration whose `minVersion`
 *      is newer than itself (e.g. a signal input needs 17.1.0);
 *   2. esbuild bundles it against that `@angular/core`: it fails on an import the old core does
 *      not export (e.g. `linkedSignal`);
 *   3. Node loads the result, which runs the directive definitions against the old runtime.
 *
 * Usage (after `npm run build ng-let`):
 *   node .github/scripts/check-min-angular.mjs
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../..');
const LIB_MANIFEST = join(ROOT, 'projects/ng-let/package.json');
const FESM_DIR = join(ROOT, 'dist/ng-let/fesm2022');

const fail = (message) => {
  console.error(`::error::${message}`);
  process.exit(1);
};

const range = JSON.parse(readFileSync(LIB_MANIFEST, 'utf8')).peerDependencies?.['@angular/core'];
const minimum = /^>=\s*(\d+\.\d+\.\d+)$/.exec(range ?? '')?.[1];
if (!minimum) {
  fail(
    `cannot read a minimum out of the @angular/core peer dependency "${range}": expected ">=x.y.z"`,
  );
}

let bundles;
try {
  bundles = readdirSync(FESM_DIR).filter((file) => file.endsWith('.mjs'));
} catch {
  bundles = [];
}
if (bundles.length === 0) {
  fail(`no bundle in ${FESM_DIR}: run "npm run build ng-let" first`);
}

const work = mkdtempSync(join(process.env.RUNNER_TEMP ?? tmpdir(), 'ng-let-min-angular-'));
const run = (command, args) =>
  execFileSync(command, args, {
    cwd: work,
    stdio: ['ignore', 'pipe', 'inherit'],
    encoding: 'utf8',
  });

try {
  console.log(`Installing Angular ${minimum}, the minimum declared by the library (${range})`);
  writeFileSync(join(work, 'package.json'), '{ "private": true, "type": "module" }\n');
  run('npm', [
    'install',
    '--no-audit',
    '--no-fund',
    '--ignore-scripts',
    '--loglevel=error',
    `@angular/core@${minimum}`,
    `@angular/compiler@${minimum}`,
    `@angular/compiler-cli@${minimum}`,
    '@babel/core@7',
    'esbuild',
  ]);

  // the linker runs in its own process, from the temporary folder, so it is the old one
  writeFileSync(
    join(work, 'link.mjs'),
    `import { readFileSync, writeFileSync } from 'node:fs';
import { transformAsync } from '@babel/core';
import { ConsoleLogger, LogLevel, NodeJSFileSystem } from '@angular/compiler-cli';
import { createEs2015LinkerPlugin } from '@angular/compiler-cli/linker/babel';

const [source, target] = process.argv.slice(2);
const linker = createEs2015LinkerPlugin({
  fileSystem: new NodeJSFileSystem(),
  logger: new ConsoleLogger(LogLevel.warn),
  linkerJitMode: false,
});
const { code } = await transformAsync(readFileSync(source, 'utf8'), {
  filename: source,
  plugins: [linker],
});
writeFileSync(target, code);
`,
  );

  for (const bundle of bundles) {
    const linked = join(work, `linked-${bundle}`);
    const entry = join(work, `entry-${bundle}`);
    const output = join(work, `out-${bundle}`);
    try {
      run('node', ['link.mjs', join(FESM_DIR, bundle), linked]);
      writeFileSync(
        entry,
        `import * as lib from './linked-${bundle}';\nconsole.log(Object.keys(lib).sort().join(', '));\n`,
      );
      run(join(work, 'node_modules/.bin/esbuild'), [
        entry,
        '--bundle',
        '--platform=node',
        '--format=esm',
        '--log-level=error',
        `--outfile=${output}`,
      ]);
      const exported = run('node', [output]).trim();
      console.log(`✔ ${bundle} links, bundles and loads with Angular ${minimum}: ${exported}`);
    } catch {
      // not `fail()`: exiting here would skip the clean-up of the temporary folder
      console.error(
        `::error::${bundle} does not work with Angular ${minimum}, the minimum in the ` +
          '@angular/core peer dependency (see the error above): avoid the newer API, ' +
          'or raise the minimum in a new major',
      );
      process.exitCode = 1;
    }
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}

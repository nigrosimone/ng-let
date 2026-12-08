/**
 * Checks that the built library still works with the oldest Angular it declares support for.
 *
 * The workspace builds and tests with the latest Angular only, so nothing else notices when the
 * library starts to rely on a newer API (as `ngSignal` did with `input()` and `linkedSignal()` in
 * 22.1.0). All the directives ship in one bundle, so such an API breaks every consumer on an older
 * Angular, not only the ones that use the new directive.
 *
 * The minimum is read from the `@angular/core` peer dependency of the library (`>=16.0.0`), and
 * exactly that version is installed in a temporary folder, together with the library packed out of
 * `dist/` with `npm pack`, as a consumer would get it. Then:
 *   1. runtime, for each bundle:
 *      - the Angular linker of that version links it: it refuses a declaration whose `minVersion`
 *        is newer than itself (e.g. a signal input needs 17.1.0);
 *      - esbuild bundles it against that `@angular/core`: it fails on an import the old core does
 *        not export (e.g. `linkedSignal`);
 *      - Node loads the result, which runs the directive definitions against the old runtime;
 *   2. types: `ngc` of that version, with its own TypeScript, under `strictTemplates` and without
 *      `skipLibCheck`, compiles the components in `min-angular/`:
 *      - `app.ts` must compile cleanly: the `.d.ts` files and the template type checking work;
 *      - `type-errors.ts` must report exactly the lines that end with `<!-- expect-error -->`: the type
 *        checker still sees the types of the directives' contexts, so the first check can not
 *        pass just because nothing was checked.
 *
 * Usage (after `npm run build ng-let`):
 *   node .github/scripts/check-min-angular.mjs
 */
import { spawnSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../..');
const LIB_MANIFEST = join(ROOT, 'projects/ng-let/package.json');
const DIST = join(ROOT, 'dist/ng-let');
const FIXTURES = join(import.meta.dirname, 'min-angular');
const EXPECT_ERROR = '<!-- expect-error -->';

const range = JSON.parse(readFileSync(LIB_MANIFEST, 'utf8')).peerDependencies?.['@angular/core'];
const minimum = /^>=\s*(\d+\.\d+\.\d+)$/.exec(range ?? '')?.[1];
if (!minimum) {
  console.error(
    `::error::cannot read a minimum out of the @angular/core peer dependency "${range}"`,
  );
  process.exit(1);
}
if (!existsSync(join(DIST, 'package.json'))) {
  console.error(`::error::no package in ${DIST}: run "npm run build ng-let" first`);
  process.exit(1);
}

// a failed check does not exit at once: the temporary folder is still removed, and the other
// checks still run, so a single run reports everything that is wrong
const failed = (message) => {
  console.error(`::error::${message}`);
  process.exitCode = 1;
};

const work = mkdtempSync(join(process.env.RUNNER_TEMP ?? tmpdir(), 'ng-let-min-angular-'));
const run = (command, args) => {
  const result = spawnSync(command, args, { cwd: work, encoding: 'utf8' });
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}${result.error?.message ?? ''}`;
  return { ok: result.status === 0, output: output.trim() };
};
// every tool runs as a JS file under this Node: on Windows `npm` and `.bin/*` are `.cmd` files,
// which spawnSync can not run without a shell
const node = process.execPath;
const npmCli = process.env.npm_execpath ?? join(node, '..', 'node_modules/npm/bin/npm-cli.js');
const npm = (args) => run(node, [npmCli, ...args]);
const bin = (pkg, name) => {
  const dir = join(work, 'node_modules', pkg);
  const { bin } = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
  return join(dir, typeof bin === 'string' ? bin : bin[name]);
};

try {
  console.log(`Installing Angular ${minimum}, the minimum declared by the library (${range})`);
  writeFileSync(join(work, 'package.json'), '{ "private": true, "type": "module" }\n');
  const packed = npm(['pack', DIST, '--pack-destination', work, '--silent']);
  if (!packed.ok) throw new Error(`npm pack failed:\n${packed.output}`);
  const installed = npm([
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
    join(work, packed.output.split('\n').pop()),
  ]);
  if (!installed.ok) throw new Error(`npm install failed:\n${installed.output}`);

  checkRuntime();
  checkTypes();
} catch (error) {
  failed(error instanceof Error ? error.message : String(error));
} finally {
  rmSync(work, { recursive: true, force: true });
}

function checkRuntime() {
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

  const fesm = join(work, 'node_modules/ng-let/fesm2022');
  for (const bundle of readdirSync(fesm).filter((file) => file.endsWith('.mjs'))) {
    const entry = `entry-${bundle}`;
    const output = `out-${bundle}`;
    writeFileSync(
      join(work, entry),
      `import * as lib from './linked-${bundle}';\nconsole.log(Object.keys(lib).sort().join(', '));\n`,
    );
    const steps = [
      ['the Angular linker', node, ['link.mjs', join(fesm, bundle), `linked-${bundle}`]],
      [
        'esbuild',
        node,
        [
          bin('esbuild', 'esbuild'),
          entry,
          '--bundle',
          '--platform=node',
          '--format=esm',
          '--log-level=error',
          `--outfile=${output}`,
        ],
      ],
      ['Node', node, [output]],
    ];
    let loaded;
    for (const [name, command, args] of steps) {
      loaded = run(command, args);
      if (!loaded.ok) {
        console.error(loaded.output);
        failed(
          `${bundle} does not work with Angular ${minimum}: ${name} failed (see above). ` +
            'Avoid the newer API, or raise the minimum in the peer dependency in a new major.',
        );
        break;
      }
    }
    if (loaded.ok) {
      console.log(
        `✔ runtime: ${bundle} links, bundles and loads with Angular ${minimum}: ${loaded.output}`,
      );
    }
  }
}

function checkTypes() {
  const typescript = JSON.parse(
    readFileSync(join(work, 'node_modules/typescript/package.json'), 'utf8'),
  ).version;
  mkdirSync(join(work, 'src'));
  cpSync(FIXTURES, join(work, 'src'), { recursive: true });

  const compile = (file) => {
    const config = `tsconfig.${file}.json`;
    writeFileSync(
      join(work, config),
      JSON.stringify({
        compilerOptions: {
          target: 'ES2022',
          module: 'ES2022',
          moduleResolution: 'node',
          lib: ['ES2022', 'dom'],
          strict: true,
          experimentalDecorators: true,
          // the library's own .d.ts files are what this checks
          skipLibCheck: false,
          noEmit: true,
          pretty: false,
        },
        angularCompilerOptions: { strictTemplates: true, strictInjectionParameters: true },
        files: [`src/${file}`],
      }),
    );
    return run(node, [bin('@angular/compiler-cli', 'ngc'), '-p', config]);
  };

  const app = compile('app.ts');
  if (app.ok) {
    console.log(`✔ types: app.ts compiles with ngc ${minimum} and TypeScript ${typescript}`);
  } else {
    console.error(app.output);
    failed(
      `app.ts does not compile with ngc ${minimum} and TypeScript ${typescript} (see above): ` +
        'the published types or the template type checking do not work on the minimum Angular.',
    );
  }

  const expected = readFileSync(join(FIXTURES, 'type-errors.ts'), 'utf8')
    .split('\n')
    .flatMap((line, index) => (line.trimEnd().endsWith(EXPECT_ERROR) ? [index + 1] : []));
  const errors = compile('type-errors.ts');
  // ngc prints template diagnostics in the pretty format whatever `pretty` says: read both
  // `file(line,col): error` and `file:line:col - error`, once the colors are stripped
  const plain = errors.output.replace(/\x1b\[[0-9;]*m/g, '');
  const reported = [
    ...new Set(
      [...plain.matchAll(/type-errors\.ts(?:\((\d+),\d+\)|:(\d+):\d+ -) error/g)].map(([, a, b]) =>
        Number(a ?? b),
      ),
    ),
  ];
  const missing = expected.filter((line) => !reported.includes(line));
  const unexpected = reported.filter((line) => !expected.includes(line));
  if (!errors.ok && missing.length === 0 && unexpected.length === 0) {
    console.log(`✔ types: type-errors.ts reports exactly its ${expected.length} expected errors`);
  } else {
    console.error(errors.output || '(ngc reported nothing)');
    failed(
      `type-errors.ts: expected errors on lines ${expected.join(', ')}, ` +
        `got them on ${reported.join(', ') || 'none'}: the template type checking of ngc ` +
        `${minimum} does not see the types of the directives' contexts as expected.`,
    );
  }
}

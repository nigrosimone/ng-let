# Changelog

## [22.1.1](https://github.com/nigrosimone/ng-let/compare/v22.1.0...v22.1.1) (2026-12-08)

### 🐛 Bug Fixes

- keep ngSignal compatible with Angular 16+ ([a370016](https://github.com/nigrosimone/ng-let/commit/a37001643344f0a64826732cdaab9f0249bf24db))

**Full Changelog**: https://github.com/nigrosimone/ng-let/compare/v22.1.0...v22.1.1

## [22.1.0](https://github.com/nigrosimone/ng-let/compare/v22.0.0...v22.1.0) (2026-12-08)

### 🚀 Features

- add ngSignal directive for local writable state in templates ([2b58aaf](https://github.com/nigrosimone/ng-let/commit/2b58aaf8dd2b65a8ead78315e2174501ad363479))

### 🧹 Chores

- take lint-staged 17 ([37212bd](https://github.com/nigrosimone/ng-let/commit/37212bd0ee80f2a8f61f68dd0b714b031bfcff85))
- format and lint on commit and push, with husky ([587dc1a](https://github.com/nigrosimone/ng-let/commit/587dc1a572388c8886d768fcda67e6f72d3e4caf))

### 📌 Other changes

- Remove dead comments ([d3e8963](https://github.com/nigrosimone/ng-let/commit/d3e896373f3d28fa6104e1648195fb63b5c94653))

**Full Changelog**: https://github.com/nigrosimone/ng-let/compare/v22.0.0...v22.1.0

## 22.0.0 (2026-07-26)

### 🚀 Features

- 21 ([60142b6](https://github.com/nigrosimone/ng-let/commit/60142b651f1a5e956830844b4e6a3a8b136b5754))
- 21 ([d6888dc](https://github.com/nigrosimone/ng-let/commit/d6888dc50defa3765f4bbb9245dcc124ee5ca0ff))
- update version to 20.0.1 in package.json ([ac8f4be](https://github.com/nigrosimone/ng-let/commit/ac8f4be0c710a2bd3a7048f98f70b479129abdba))
- update version to 20.0.0 in package.json ([9e2af0f](https://github.com/nigrosimone/ng-let/commit/9e2af0ff645deb59d58b03804dfaaa96097ffd45))
- angular 20 ([ab0633e](https://github.com/nigrosimone/ng-let/commit/ab0633e324650d3ee48c3fcda5788694369b4707))
- angular 19 ([5512b4f](https://github.com/nigrosimone/ng-let/commit/5512b4fb729e9000eca91989089f3c74f0114a24))
- standalone ([75fab0e](https://github.com/nigrosimone/ng-let/commit/75fab0e7a3ac8651e6f1c79c74ae71f251d88b5a))

### 🐛 Bug Fixes

- stop narrowing the bound expression like *ngIf does ([088701c](https://github.com/nigrosimone/ng-let/commit/088701c04808e97f9609ed35259464fdf769fc63))
- export NgLetContext and correct the peer range ([2221729](https://github.com/nigrosimone/ng-let/commit/2221729fa8493912096683f336e951c03831fc27))
- make context property readonly in NgLetDirective ([f4426f7](https://github.com/nigrosimone/ng-let/commit/f4426f7c9b389c5288e2889c85cdff4b106f8f62))
- Missing semicolon ([c44e419](https://github.com/nigrosimone/ng-let/commit/c44e419f399703905b341f521ab0fa6d1765eb68))
- docs ([9b691ff](https://github.com/nigrosimone/ng-let/commit/9b691ff1f47a825af8674c3d93d85b63f6bf0002))

### 📝 Documentation

- replace the StackBlitz demo with a runnable example in-repo ([b562827](https://github.com/nigrosimone/ng-let/commit/b56282740083dd7198e83c765fe8ad187e5962ac))
- improve ([dd2a4c8](https://github.com/nigrosimone/ng-let/commit/dd2a4c8e268e5366adaddd27bf02ab3292dcda2e))
- typo ([22672ce](https://github.com/nigrosimone/ng-let/commit/22672ce8783aa9cc362b011a324968774195ec12))
- improve ([99fae9a](https://github.com/nigrosimone/ng-let/commit/99fae9ad256457dfe0e6869d5a585a100f405d3b))
- improve ([a1521fd](https://github.com/nigrosimone/ng-let/commit/a1521fd5b5c84b07a5299c45fe9bc5a02307ff2a))

### ✅ Tests

- cover falsy values, nesting and single evaluation ([f7b12ac](https://github.com/nigrosimone/ng-let/commit/f7b12ac8a7286fbb2a75526be24dc45a467b4942))

### 🤖 CI

- let an explicit release version match the manifest, and bump the actions to v7 ([8929f66](https://github.com/nigrosimone/ng-let/commit/8929f66c2447b22d9321858545f43cec3cfbeba7))
- add the GitHub Actions build and release workflows ([f514a2e](https://github.com/nigrosimone/ng-let/commit/f514a2eb63f8e3676f0335f55f5bb3005b407319))

### 🧹 Chores

- modernise the ESLint flat config and add Prettier ([7a5d54f](https://github.com/nigrosimone/ng-let/commit/7a5d54fc4b0d5d21106f682f05c294d89d88c479))
- replace Karma and Jasmine with Vitest ([5af5de3](https://github.com/nigrosimone/ng-let/commit/5af5de31d9d2452fac3c0b43ac617f3a2ce92ea0))
- upgrade the workspace to Angular 22 ([fa0b3ce](https://github.com/nigrosimone/ng-let/commit/fa0b3ceec03be9c7b110998e66dcb400ca93c096))
- update readme ([0f874fc](https://github.com/nigrosimone/ng-let/commit/0f874fcdae051b0283c4e351df01a855340f7497))
- migration to standalone ([02f0d0a](https://github.com/nigrosimone/ng-let/commit/02f0d0a995aa86ffb06fa91d1eb76466e5f6bd23))
- better test ([25e3a1d](https://github.com/nigrosimone/ng-let/commit/25e3a1d506bcd73103b42de9701648c7a1c833e7))
- add tests ([ecccde8](https://github.com/nigrosimone/ng-let/commit/ecccde87e6dc819c276490fd622631b5eb76e311))
- add new test ([90fb42d](https://github.com/nigrosimone/ng-let/commit/90fb42d76d469f3e3dd53a0d17056202e33096c8))
- better test ([1e8b063](https://github.com/nigrosimone/ng-let/commit/1e8b0630f76157f762d394bfe51315c1deebdd35))
- format ([e7d4d70](https://github.com/nigrosimone/ng-let/commit/e7d4d7071daed61149be8733d79a83191073911c))
- simplify code ([8dedeac](https://github.com/nigrosimone/ng-let/commit/8dedeac8ed99559c8c63ecbb82a10ac51908716d))

### 📌 Other changes

- 21.0.1 ([2290c24](https://github.com/nigrosimone/ng-let/commit/2290c2429fe9f5b32b99385e8c8ea64739ca5371))
- 20.0.1 ([fed62d6](https://github.com/nigrosimone/ng-let/commit/fed62d6e20525cd16d53bd4e2097a45654512802))
- 19.0.1 ([0d2b5e2](https://github.com/nigrosimone/ng-let/commit/0d2b5e23709444f7b973812da6cedba8075e4ae2))
- 19.0.1 ([7d16fb1](https://github.com/nigrosimone/ng-let/commit/7d16fb1f3f42acd210be973a01fc96fcb845c916))
- Update README.md ([4816949](https://github.com/nigrosimone/ng-let/commit/4816949020152d82be551684402f98899df7814c))
- 18.0.3 ([070a927](https://github.com/nigrosimone/ng-let/commit/070a927f3b0d50c744d66c0feb0439504b3dc878))
- 18.0.3 ([b51fab8](https://github.com/nigrosimone/ng-let/commit/b51fab812463d3564757dad763e9cc8217345d31))
- 18.0.2 ([0494809](https://github.com/nigrosimone/ng-let/commit/04948092b7db7973b26ab438b228eee753b47588))
- 18.0.2 ([aabf9e6](https://github.com/nigrosimone/ng-let/commit/aabf9e61f8cf3495c6847dfc6882490a66bdb1be))
- Update README.md ([f27bd20](https://github.com/nigrosimone/ng-let/commit/f27bd203615a3141bdba00f7f147ec36d616f512))
- 18.0.1 ([279e246](https://github.com/nigrosimone/ng-let/commit/279e2464b272118d85ed7875a9576c23b1cdbdeb))
- 18.0.1 ([f91e53b](https://github.com/nigrosimone/ng-let/commit/f91e53b009e146325852477be27299bf050a0e42))
- Angular 18 ([84f4c2f](https://github.com/nigrosimone/ng-let/commit/84f4c2fccd47ef6b34867d576529270c6286a662))
- 17.0.4 ([84aa70d](https://github.com/nigrosimone/ng-let/commit/84aa70d590c57c7e44c24b6603f25c233ec99261))
- 17.0.4 ([790633e](https://github.com/nigrosimone/ng-let/commit/790633eaa9348b7fe12d0a94dc849cdbcea6aef0))
- 17.0.3 ([09d1e0b](https://github.com/nigrosimone/ng-let/commit/09d1e0bb3fa10e39a7e602c161cc0887c65c730a))
- 17.0.3 ([a20f5c0](https://github.com/nigrosimone/ng-let/commit/a20f5c00ba6726cd90427b0ab31c90b6308f6d54))
- 17.0.2 ([9db7af0](https://github.com/nigrosimone/ng-let/commit/9db7af04d3207a09d3a7098c51c4fb2bda1010e7))
- 17.0.2 ([7edcee6](https://github.com/nigrosimone/ng-let/commit/7edcee6ac8d056de172e50cad4faa8ef14e40938))
- 17.0.1 ([cf99770](https://github.com/nigrosimone/ng-let/commit/cf99770b00d3f0c3cad10bc48650891f9b0429a5))
- 17.0.1 ([b846394](https://github.com/nigrosimone/ng-let/commit/b84639461129ff62ad37d08c071a5fbb93c0c063))
- Angular 17 ([c6b80d4](https://github.com/nigrosimone/ng-let/commit/c6b80d43d4e00216d5de6e7dcb3e8aa9b21ea65e))
- fix typo ([07255b8](https://github.com/nigrosimone/ng-let/commit/07255b89d7e863ded729c8b7e1554ebc22a4de92))
- 16.0.2 ([78568c3](https://github.com/nigrosimone/ng-let/commit/78568c3503945b392077a7dd0ff9b1fdb033dfea))
- 16.0.2 ([065ee92](https://github.com/nigrosimone/ng-let/commit/065ee921fc29cb7dd2f17caaab0cae47dd04337d))
- signal example ([12b127f](https://github.com/nigrosimone/ng-let/commit/12b127ff114375c18af0fdc97630bf578b53160e))
- up ([76f576c](https://github.com/nigrosimone/ng-let/commit/76f576cb5225d3ce9eb83bd520e17128249fac26))
- 16.0.1 ([1929d82](https://github.com/nigrosimone/ng-let/commit/1929d8237535b2b8e17e04d3d47595a93c1500fb))
- Angular 16 ([44b9aa3](https://github.com/nigrosimone/ng-let/commit/44b9aa322664141c07f9082a9d3dae87024eda36))
- lint fix ([3d6697a](https://github.com/nigrosimone/ng-let/commit/3d6697a5ee087999c8b773f004c3ae352b29b3e1))
- 15.0.2 ([1e65bef](https://github.com/nigrosimone/ng-let/commit/1e65bef0addcb538f301143a05bfaa4a6694da39))
- 15.0.2 ([57de2d9](https://github.com/nigrosimone/ng-let/commit/57de2d9f5efdf86886018edd2f0168f050f7151d))
- fix type ([3e29d67](https://github.com/nigrosimone/ng-let/commit/3e29d679544fbc78cad4572ffb2cab2c1f74b838))
- docs ([51c533a](https://github.com/nigrosimone/ng-let/commit/51c533a02f19cefb8ac8b89d8fd1bb964c0e7197))
- 15.0.1 ([688901c](https://github.com/nigrosimone/ng-let/commit/688901c13997851f9fca6ccbb8a09187f0a9f926))
- 15.0.1 ([ce4ff4a](https://github.com/nigrosimone/ng-let/commit/ce4ff4a6543cb02eb45b7d89cf23626a991bb35c))
- Angular 15 ([b163016](https://github.com/nigrosimone/ng-let/commit/b163016cb8c2bb7fadafa957052666c7697132da))
- codeclimate ([d7b2bb6](https://github.com/nigrosimone/ng-let/commit/d7b2bb6f3e5e4f9df1ddc46ba747daab2d07ac7e))
- Update FUNDING.yml ([8e118d2](https://github.com/nigrosimone/ng-let/commit/8e118d253f198c83720cc67d77cc4fa9dd08efce))
- Founding ([fed9228](https://github.com/nigrosimone/ng-let/commit/fed9228c87f6aa13481891576c15bff977a5def1))
- up ([aef170b](https://github.com/nigrosimone/ng-let/commit/aef170b94ec72173d1488d97cabdc1dfc2764376))
- docs ([3c3c5b7](https://github.com/nigrosimone/ng-let/commit/3c3c5b73674443788d5a9bf696ee5e3d838ddf01))
- update deps ([6bec023](https://github.com/nigrosimone/ng-let/commit/6bec0237dcbb3ee08c60b338b80537028ff9e6f8))
- 14.0.1 ([aa5a6cc](https://github.com/nigrosimone/ng-let/commit/aa5a6ccb369d7aaa03a3ba54b166bfcbbac3f56a))
- 14.0.1 ([b8d2afe](https://github.com/nigrosimone/ng-let/commit/b8d2afe5583b2009b1828f3b79541a13966a3096))
- 14.0.3 ([da91cb0](https://github.com/nigrosimone/ng-let/commit/da91cb019c90679813f2f83e58c4066269a0147e))
- 14.0.2 ([55e6950](https://github.com/nigrosimone/ng-let/commit/55e69502df4100ef887618626e2787a69f1430f7))
- 14.0.1 ([9b087db](https://github.com/nigrosimone/ng-let/commit/9b087dbb674f4ac570f662928566e6a17ec9103d))
- reset ([1d9c4f9](https://github.com/nigrosimone/ng-let/commit/1d9c4f95b5e2d26d005e6447694bc390c75aa99e))
- 14.0.2 ([06c400b](https://github.com/nigrosimone/ng-let/commit/06c400b533401987174d59f82a6b0279c67d7925))
- 14.0.1 ([e9a3f2e](https://github.com/nigrosimone/ng-let/commit/e9a3f2e22b93c421b7a762fdb9bf5c1080a1380e))
- up ([7227bf7](https://github.com/nigrosimone/ng-let/commit/7227bf7e96f7c941cf1ebae6557f3e57f2c0e7ad))
- Upgrade Angular 14 ([ab4c47a](https://github.com/nigrosimone/ng-let/commit/ab4c47a7219de074f55f79b88f9bdc7019d59f60))
- 13.0.6 ([3cc0c5e](https://github.com/nigrosimone/ng-let/commit/3cc0c5e405c799fe512900e5135099858600163e))
- 13.0.6 ([c95cfa3](https://github.com/nigrosimone/ng-let/commit/c95cfa3e7873cf64158b21ba8d85f1a66b87b422))
- update deps ([f6338e9](https://github.com/nigrosimone/ng-let/commit/f6338e96e356f9ac3a43c61ae77260d14b626ca6))
- Update README.md ([b00bd28](https://github.com/nigrosimone/ng-let/commit/b00bd28793104586fc754b648321149a04004cfc))
- fix karma ([b5eb95b](https://github.com/nigrosimone/ng-let/commit/b5eb95b9376bac7ed1d26a62b8ff68004ca38e3d))
- 13.0.5 ([897d2fc](https://github.com/nigrosimone/ng-let/commit/897d2fc6dfe06212b1779a3de9b05cc822ab02ea))
- 13.0.5 ([7ba62c5](https://github.com/nigrosimone/ng-let/commit/7ba62c59a19cc4cc062e2d20ce24309035ea1fa7))
- Upgrade ibrary ([259ed04](https://github.com/nigrosimone/ng-let/commit/259ed046c3d4ddad1fb7f785f364763c52a84413))
- Description ([ebb0513](https://github.com/nigrosimone/ng-let/commit/ebb05135cce449b38afbe928c93ca91ee31d4042))
- up ([998ff2d](https://github.com/nigrosimone/ng-let/commit/998ff2d3121f4a06247ff271410bab235dee172b))
- 13.0.4 ([12aab7e](https://github.com/nigrosimone/ng-let/commit/12aab7e158f6671ac2bea4f290d87f422a4cc02c))
- Coverage ivy method ([b9ba9ed](https://github.com/nigrosimone/ng-let/commit/b9ba9eded8566f420dfb48b279cbff4e07155555))
- Update README.md ([1105c99](https://github.com/nigrosimone/ng-let/commit/1105c99be61c55269846977563c9afc72b82c9dd))
- update deps ([6d6bb90](https://github.com/nigrosimone/ng-let/commit/6d6bb901ae738e44bf7fe947b00d7fd682dee2aa))
- Docs ([8aca2f7](https://github.com/nigrosimone/ng-let/commit/8aca2f7edbf578b0d879aee443dd21328c5afbbb))
- Improve test ([ca37a8d](https://github.com/nigrosimone/ng-let/commit/ca37a8d672351f05127ee423e23a8412c4e1f079))
- 13.0.3 ([75b08d8](https://github.com/nigrosimone/ng-let/commit/75b08d8d1ff6321f043bf0fdbe17b3ab2077f5f6))
- 13.0.3 ([5707552](https://github.com/nigrosimone/ng-let/commit/57075524bba9478e306d8c9553e6a6791f424ad9))
- Add ngTemplateContextGuard ([a44b430](https://github.com/nigrosimone/ng-let/commit/a44b430dd1fd8b650b1e626dc75596fc2041b8d6))
- up ([ada01f3](https://github.com/nigrosimone/ng-let/commit/ada01f3b1d3f1cfa374b39064e8d86d07b758822))
- 13.0.2 ([b39dfcf](https://github.com/nigrosimone/ng-let/commit/b39dfcf8a09184c46aeb01b216127bb82f6a7c1b))
- New sintax let ([d0029b2](https://github.com/nigrosimone/ng-let/commit/d0029b27771e4d7f1018d27f714d95bcac13dc84))
- better docs ([fa95fa9](https://github.com/nigrosimone/ng-let/commit/fa95fa9d9584baf4662b038281a40f8becfe429a))
- Angular 13 project fix ([785c154](https://github.com/nigrosimone/ng-let/commit/785c154a7dd0f2ec763e9b7f760bc645087ade41))
- 13.0.1 ([71c2d04](https://github.com/nigrosimone/ng-let/commit/71c2d0426eb60d477e7a3e371d826b87a6e3e0f2))
- 13.0.1 ([842e77b](https://github.com/nigrosimone/ng-let/commit/842e77baadf86e6da29e3e1e919c45a6f9508e8c))
- Fix badge ([25d0287](https://github.com/nigrosimone/ng-let/commit/25d028743594369e64cf82d0177d9789371f9ec8))
- Angular 13 ([cb33d57](https://github.com/nigrosimone/ng-let/commit/cb33d57040780870d88e173183597ae1264c3c45))
- Update README.md ([ef98860](https://github.com/nigrosimone/ng-let/commit/ef9886042c50951fe7fe1b2dcff96df7b9ef54ef))
- Add more test ([4651c87](https://github.com/nigrosimone/ng-let/commit/4651c872736f88d6392bdbce0b6df25a1d70998a))
- 2.0.1 ([b051a41](https://github.com/nigrosimone/ng-let/commit/b051a41ae5687671d101ec43c59645e074c7951a))
- 2.0.1 ([965c1d6](https://github.com/nigrosimone/ng-let/commit/965c1d6dc045a6e2371b38e8f66bb38d0bfb253f))
- Angular 12 ([f924948](https://github.com/nigrosimone/ng-let/commit/f924948f3b1d7a158bd3342748c081177bf81d35))
- Add info ([48fda09](https://github.com/nigrosimone/ng-let/commit/48fda09174700e592e499647fced833e52c9197b))
- up ([07f8b41](https://github.com/nigrosimone/ng-let/commit/07f8b411225a229a74914ca471bdf0b666ca550d))
- 1.0.7 ([5b8bd5d](https://github.com/nigrosimone/ng-let/commit/5b8bd5df8ad68332d276aa392aa2eb95bfbda34f))
- up ([e806766](https://github.com/nigrosimone/ng-let/commit/e806766fcd1dc769e66642f1287d1fc2b7efa77b))
- up ([a267fe2](https://github.com/nigrosimone/ng-let/commit/a267fe29880aae5c87c8089fa793df8fe4cb713f))
- 1.0.6 ([afa9d32](https://github.com/nigrosimone/ng-let/commit/afa9d32c1110946b88843a3e3251fd4871ba39d7))
- up ([e38d646](https://github.com/nigrosimone/ng-let/commit/e38d64644118110e6cbd4e2ca0dcc4a27c791b3b))
- up ([6c6f7a8](https://github.com/nigrosimone/ng-let/commit/6c6f7a82a1f02bb992df0766d59d31db2130e72d))
- 1.0.5 ([641b903](https://github.com/nigrosimone/ng-let/commit/641b9030a744a391fb73ed4d5f8b9d442cf6de34))
- up ([a886f3b](https://github.com/nigrosimone/ng-let/commit/a886f3ba77191d1ef6640a3625440948c1fb1c59))
- 1.0.4 ([64f2681](https://github.com/nigrosimone/ng-let/commit/64f2681fcdab84afa14b95ad25b1f696f586571f))
- up ([bf9986c](https://github.com/nigrosimone/ng-let/commit/bf9986c4b57c9ef7ed80f8d2564504340497f2a1))
- Initial commit ([1654bbd](https://github.com/nigrosimone/ng-let/commit/1654bbde2fdb2e03dc80b83a59f715b07be869f1))

**Full Changelog**: https://github.com/nigrosimone/ng-let/commits/v22.0.0

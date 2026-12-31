## [2.15.0](https://github.com/markrahq/markra/compare/v2.14.15...v2.15.0) (2026-12-31)

### Features

* **spellcheck:** support British English and switch installed dictionaries ([#842](https://github.com/markrahq/markra/issues/842)) ([e3ba3b3](https://github.com/markrahq/markra/commit/e3ba3b30e09c2bd1087ed3c21d7bcba79d01dfa7)), closes [#841](https://github.com/markrahq/markra/issues/841)

### Bug Fixes

* **desktop:** restore standard macOS window shortcuts ([#832](https://github.com/markrahq/markra/issues/832)) ([5bacd16](https://github.com/markrahq/markra/commit/5bacd1635e673e1a7ace110c248da3200db6e3a1))
* **export:** explain missing PDF browser dependency ([#835](https://github.com/markrahq/markra/issues/835)) ([3c22a53](https://github.com/markrahq/markra/commit/3c22a533629dc92af61df510e1a1c452260775ee))
* **markdown:** correct mention offsets on continuation lines ([#840](https://github.com/markrahq/markra/issues/840)) ([78877f3](https://github.com/markrahq/markra/commit/78877f3b293f9cce42f9f5b4ecd1fe345f1b5ca9))

### Performance Improvements

* **editor:** reduce typing overhead in large Markdown documents ([#838](https://github.com/markrahq/markra/issues/838)) ([663389a](https://github.com/markrahq/markra/commit/663389ab287d8c0cd89331b16b60cc2a506f599d))

## [2.14.15](https://github.com/markrahq/markra/compare/v2.14.14...v2.14.15) (2026-12-22)

### Features

* **app:** add keyboard navigation for tabs and files ([#823](https://github.com/markrahq/markra/issues/823)) ([eaed253](https://github.com/markrahq/markra/commit/eaed253ab8689c20c29e2beeaf466e38edddcd98)), closes [#816](https://github.com/markrahq/markra/issues/816)
* **desktop:** add Trackdock usage analytics with a privacy toggle ([#831](https://github.com/markrahq/markra/issues/831)) ([408d9a9](https://github.com/markrahq/markra/commit/408d9a9004282d56cd6b903fc71c4c42c6ceae7d))

### Bug Fixes

* **app:** keep the outline on the document in use ([#827](https://github.com/markrahq/markra/issues/827)) ([3a65906](https://github.com/markrahq/markra/commit/3a65906cdb3a7032ca1a7c6965f342ad7b883cf5))
* **editor:** keep image paths editable without opening AI quick input ([#830](https://github.com/markrahq/markra/issues/830)) ([da89808](https://github.com/markrahq/markra/commit/da89808cecd9dbaae567b92658e2eea47ad322f2))

## [2.14.14](https://github.com/markrahq/markra/compare/v2.14.13...v2.14.14) (2026-12-11)

### Bug Fixes

* **app:** focus visible active tab editor when switching tabs ([#818](https://github.com/markrahq/markra/issues/818)) ([d232677](https://github.com/markrahq/markra/commit/d232677ef5c01b8381e8d8b4b98c2bc2f270c5ac))
* **desktop:** exit app when last user window closes on non-macOS ([#822](https://github.com/markrahq/markra/issues/822)) ([d854def](https://github.com/markrahq/markra/commit/d854def8df61b862562bb70ebe9e7c03764c6c0f))

## [2.14.13](https://github.com/markrahq/markra/compare/v2.14.12...v2.14.13) (2026-12-06)

### Bug Fixes

* **app:** focus AI inputs when opened by shortcut ([#815](https://github.com/markrahq/markra/issues/815)) ([fac2572](https://github.com/markrahq/markra/commit/fac257273a12ffc20400ceea93e206a8339ec105))
* **app:** keep floating selection toolbar visible with AI quick input ([#813](https://github.com/markrahq/markra/issues/813)) ([b51db97](https://github.com/markrahq/markra/commit/b51db97bd9489189b2dc169e1c7ab5ae66ee0b44))
* **editor:** keep caret after checkbox in nested empty task items ([#814](https://github.com/markrahq/markra/issues/814)) ([f979aac](https://github.com/markrahq/markra/commit/f979aac52d53ddddf8dc44ad5ae6db7352651f71))

## [2.14.12](https://github.com/markrahq/markra/compare/v2.14.11...v2.14.12) (2026-12-02)

### Bug Fixes

* **editor:** open angle-bracket link destinations ([#808](https://github.com/markrahq/markra/issues/808)) ([be7a6f6](https://github.com/markrahq/markra/commit/be7a6f63b3ff228019cf3d3a7be567d194376d1d))

## [2.14.11](https://github.com/markrahq/markra/compare/v2.14.10...v2.14.11) (2026-11-29)

### Bug Fixes

* **editor:** keep block controls visible in narrow panes ([#807](https://github.com/markrahq/markra/issues/807)) ([8a5a049](https://github.com/markrahq/markra/commit/8a5a049c149add7bc1c3596da60351f0d7a1dfc8))
* **editor:** render angle-bracket image destinations ([#806](https://github.com/markrahq/markra/issues/806)) ([f80faed](https://github.com/markrahq/markra/commit/f80faed0513ddb00c304d557ccbc460c8ee89fdf))

## [2.14.10](https://github.com/markrahq/markra/compare/v2.14.9...v2.14.10) (2026-11-28)

### Bug Fixes

* **editor:** preserve literal text pasted into code fences ([#803](https://github.com/markrahq/markra/issues/803)) ([eeb68a2](https://github.com/markrahq/markra/commit/eeb68a256e2574cb4d219eb5f2d67d277bcfd8ee))

## [2.14.9](https://github.com/markrahq/markra/compare/v2.14.8...v2.14.9) (2026-11-25)

### Features

* **app:** copy file paths from the file tree context menu ([#799](https://github.com/markrahq/markra/issues/799)) ([4feeccb](https://github.com/markrahq/markra/commit/4feeccb9069e9679551a2a39fe7403502340235c))

### Bug Fixes

* **app:** match fixed shortcuts by physical key on non-Latin layouts ([#797](https://github.com/markrahq/markra/issues/797)) ([9030eb1](https://github.com/markrahq/markra/commit/9030eb106540b5f61504ae870c7a4faa8121ecae))
* **editor:** align list item continuation lines with the item text ([#800](https://github.com/markrahq/markra/issues/800)) ([f71ca31](https://github.com/markrahq/markra/commit/f71ca3131bb727f59ebcf6af19334615c1ccbc16))
* **editor:** paint preview selection natively on Linux ([#795](https://github.com/markrahq/markra/issues/795)) ([5f56d43](https://github.com/markrahq/markra/commit/5f56d43f8e45644d74cbca58a38b3bf7f7c38514))

### Performance Improvements

* **app:** faster tab switching for documents with many headings ([#801](https://github.com/markrahq/markra/issues/801)) ([7b5f15c](https://github.com/markrahq/markra/commit/7b5f15c30372875de14683eaf596b0d5e9e07b7c))

## [2.14.8](https://github.com/markrahq/markra/compare/v2.14.7...v2.14.8) (2026-11-19)

### Bug Fixes

* **desktop:** time out clean window shutdown persistence ([#792](https://github.com/markrahq/markra/issues/792)) ([1c4197f](https://github.com/markrahq/markra/commit/1c4197f2f58268da45f79d6c656c01956112537f)), closes [#791](https://github.com/markrahq/markra/issues/791)

## [2.14.7](https://github.com/markrahq/markra/compare/v2.14.6...v2.14.7) (2026-11-15)

### Bug Fixes

* **editor:** honor code block wrapping preference ([#788](https://github.com/markrahq/markra/issues/788)) ([cea4080](https://github.com/markrahq/markra/commit/cea40808f7cfd08007924fdeb80604d0fb3a0ed7))

## [2.14.6](https://github.com/markrahq/markra/compare/v2.14.5...v2.14.6) (2026-11-13)

### Bug Fixes

* **editor:** scale headings and tighten default spacing ([#786](https://github.com/markrahq/markra/issues/786)) ([25cd8c5](https://github.com/markrahq/markra/commit/25cd8c5dfb2983be30b1af010d90885f0fa9e41b)), closes [#711](https://github.com/markrahq/markra/issues/711)

## [2.14.5](https://github.com/markrahq/markra/compare/v2.14.4...v2.14.5) (2026-11-10)

### Bug Fixes

* **editor:** restore visual search navigation and highlights ([#782](https://github.com/markrahq/markra/issues/782)) ([7944f69](https://github.com/markrahq/markra/commit/7944f6985d9e58b3bb669f96502001b424ba415b)), closes [#781](https://github.com/markrahq/markra/issues/781)
* **web:** handle denied Markdown saves ([#783](https://github.com/markrahq/markra/issues/783)) ([8c30537](https://github.com/markrahq/markra/commit/8c305376dcf8fbb9666bf99f2e6a9679074db878))

## [2.14.4](https://github.com/markrahq/markra/compare/v2.14.3...v2.14.4) (2026-11-04)

### Bug Fixes

* **files:** skip unreadable workspace subdirectories ([#780](https://github.com/markrahq/markra/issues/780)) ([2aeaae0](https://github.com/markrahq/markra/commit/2aeaae0c1c682124d4f046ebe18d007a70186d71)), closes [#779](https://github.com/markrahq/markra/issues/779)

## [2.14.3](https://github.com/markrahq/markra/compare/v2.14.2...v2.14.3) (2026-10-30)

### Bug Fixes

* **editor:** refresh reused table cell positions ([#775](https://github.com/markrahq/markra/issues/775)) ([d37b2be](https://github.com/markrahq/markra/commit/d37b2be0d1be1e62a78ec8ff06188f0a460ba448))
* **web:** restore Android toolbar and file tree scrolling ([#776](https://github.com/markrahq/markra/issues/776)) ([e8d63f8](https://github.com/markrahq/markra/commit/e8d63f85ad2a14a310fb80cf0b7e823178f5d920))

## [2.14.2](https://github.com/markrahq/markra/compare/v2.14.1...v2.14.2) (2026-10-30)

### Bug Fixes

* **editor:** align outline navigation with Markdown headings ([#774](https://github.com/markrahq/markra/issues/774)) ([51a207c](https://github.com/markrahq/markra/commit/51a207c697e2f095be46b8729e3fd481ccaad998))

## [2.14.1](https://github.com/markrahq/markra/compare/v2.14.0...v2.14.1) (2026-10-25)

### Bug Fixes

* **desktop:** allow quitting through the app menu ([#769](https://github.com/markrahq/markra/issues/769)) ([0d348fd](https://github.com/markrahq/markra/commit/0d348fdb3e2917d0df62a81ae2fef173d51efe03))
* **editor:** align typewriter band with the caret visual row ([#771](https://github.com/markrahq/markra/issues/771)) ([ef7ebbd](https://github.com/markrahq/markra/commit/ef7ebbd8188d2554e169794e6c1077f3881d721e))
* **editor:** preserve ordinary square brackets in preview ([#768](https://github.com/markrahq/markra/issues/768)) ([5c6a22b](https://github.com/markrahq/markra/commit/5c6a22b64a530b22fe73b7de4de7ba29e8448c8c))

## [2.14.0](https://github.com/markrahq/markra/compare/v2.13.1...v2.14.0) (2026-10-23)

### Features

* **web:** add desktop offline PWA support ([#764](https://github.com/markrahq/markra/issues/764)) ([bc0977f](https://github.com/markrahq/markra/commit/bc0977fb0840143699d5b55212544cd471a37b95))

### Bug Fixes

* **editor:** stabilize typewriter mode during drag selection ([#765](https://github.com/markrahq/markra/issues/765)) ([96168ab](https://github.com/markrahq/markra/commit/96168ab02d47d5a100efd355581d54d8189dcc54))
* **web:** allow clipboard files beside the document ([#763](https://github.com/markrahq/markra/issues/763)) ([8b48c73](https://github.com/markrahq/markra/commit/8b48c73de1aa7a22d3315e1178ae2175aacec57c)), closes [#762](https://github.com/markrahq/markra/issues/762)

## [2.13.1](https://github.com/markrahq/markra/compare/v2.13.0...v2.13.1) (2026-10-19)

### Features

* **release:** add Windows x64 WinGet distribution ([#760](https://github.com/markrahq/markra/issues/760)) ([4560ba1](https://github.com/markrahq/markra/commit/4560ba1f878f8bd5111dc602ccf5de0a5110085e)), closes [#757](https://github.com/markrahq/markra/issues/757)

### Bug Fixes

* **desktop:** improve PDF export discovery and diagnostics ([#761](https://github.com/markrahq/markra/issues/761)) ([a5afb86](https://github.com/markrahq/markra/commit/a5afb8632fa6c2e7a3047fc8cf1bad7d516723db)), refs [#759](https://github.com/markrahq/markra/issues/759)

## [2.13.0](https://github.com/markrahq/markra/compare/v2.12.1...v2.13.0) (2026-10-16)

### Features

* **desktop:** support custom user data directories ([#756](https://github.com/markrahq/markra/issues/756)) ([fa3f9e9](https://github.com/markrahq/markra/commit/fa3f9e9ac8e6ee6bdddbacab6ed4ba3e3480f5fa))

## [2.12.1](https://github.com/markrahq/markra/compare/v2.12.0...v2.12.1) (2026-10-05)

### Bug Fixes

* **app:** insert newline on Shift+Enter in AI inputs ([#748](https://github.com/markrahq/markra/issues/748)) ([867d4dd](https://github.com/markrahq/markra/commit/867d4dd1c3c1457bb472d9f5916059a5d43d15ab)), closes [#746](https://github.com/markrahq/markra/issues/746)
* **editor:** render ordered lists with sequential numbering ([#753](https://github.com/markrahq/markra/issues/753)) ([f2e809d](https://github.com/markrahq/markra/commit/f2e809dbec2e9946edff3541dca5f19537fe4676))
* **export:** render HTML tables and preserve vertical alignment ([#752](https://github.com/markrahq/markra/issues/752)) ([6f40262](https://github.com/markrahq/markra/commit/6f40262c5b35bc08955e3810fd595d0d968c0583))

## [2.12.0](https://github.com/markrahq/markra/compare/v2.11.2...v2.12.0) (2026-09-24)

### Features

* **export:** show completion notices with file location actions ([#745](https://github.com/markrahq/markra/issues/745)) ([c7e88f1](https://github.com/markrahq/markra/commit/c7e88f143458b061fda8c060aaa060c353e64ede))
* **storage:** support filename variables in asset folders ([#743](https://github.com/markrahq/markra/issues/743)) ([c319526](https://github.com/markrahq/markra/commit/c319526a42306cca922d4ea15566d3db5d1a33c8)), closes [#742](https://github.com/markrahq/markra/issues/742)
* **themes:** add theme folders and basic Typora compatibility ([#726](https://github.com/markrahq/markra/issues/726)) ([cd73445](https://github.com/markrahq/markra/commit/cd73445399e57290386839c4663578caad4ab85f))

## [2.11.2](https://github.com/markrahq/markra/compare/v2.11.1...v2.11.2) (2026-09-20)

### Bug Fixes

* **editor:** preserve first-click caret in WKWebView ([#737](https://github.com/markrahq/markra/issues/737)) ([da6c518](https://github.com/markrahq/markra/commit/da6c518c2b01db71bf93a07445194b4293218a1c)), closes [#736](https://github.com/markrahq/markra/issues/736)
* **editor:** show Mermaid render diagnostics ([#741](https://github.com/markrahq/markra/issues/741)) ([7ed626f](https://github.com/markrahq/markra/commit/7ed626fef228e4371507e18b83cd27a58d8e3710)), closes [#740](https://github.com/markrahq/markra/issues/740)

## [2.11.1](https://github.com/markrahq/markra/compare/v2.11.0...v2.11.1) (2026-09-17)

### Bug Fixes

* **ai:** wait for streamed chunks before closing responses ([#734](https://github.com/markrahq/markra/issues/734)) ([2c9a5a1](https://github.com/markrahq/markra/commit/2c9a5a189a923f7fc97f8845941dea5eeac81d00)), closes [#724](https://github.com/markrahq/markra/issues/724)
* **editor:** scale table text with body font size ([#735](https://github.com/markrahq/markra/issues/735)) ([f188940](https://github.com/markrahq/markra/commit/f1889404d87411c17c10dc27cbebd211bee5462a))
* **fonts:** use proportional quotes in non-Chinese locales ([#732](https://github.com/markrahq/markra/issues/732)) ([cd4df45](https://github.com/markrahq/markra/commit/cd4df452be25a6ae85d70a7266a686a7408a2f5b)), closes [#731](https://github.com/markrahq/markra/issues/731)
* **web:** handle directory picker cancellation ([#733](https://github.com/markrahq/markra/issues/733)) ([43619a7](https://github.com/markrahq/markra/commit/43619a799e12af252a3b8ce549138ecce1a0e8c2)), closes [#730](https://github.com/markrahq/markra/issues/730)

## [2.11.0](https://github.com/markrahq/markra/compare/v2.10.3...v2.11.0) (2026-09-13)

### Features

* **ai:** add OrcaRouter provider ([#718](https://github.com/markrahq/markra/issues/718)) ([cc97f4c](https://github.com/markrahq/markra/commit/cc97f4ccafaba8544ca983779de58b57ac7ad7b3)), closes [#715](https://github.com/markrahq/markra/issues/715)
* **editor:** add editable HTML tables with merged cells ([#720](https://github.com/markrahq/markra/issues/720)) ([a9416b3](https://github.com/markrahq/markra/commit/a9416b3f92cae6692f108b88674f0733172c3a94))

### Bug Fixes

* **desktop:** apply saved theme before window startup ([#716](https://github.com/markrahq/markra/issues/716)) ([0064fba](https://github.com/markrahq/markra/commit/0064fba9427a866b0f8f4b23fe6381940043a6b8)), closes [#713](https://github.com/markrahq/markra/issues/713)
* **editor:** prevent ordered list markers from wrapping ([#725](https://github.com/markrahq/markra/issues/725)) ([b114c3c](https://github.com/markrahq/markra/commit/b114c3c188decbd3816acf6a85e86c82983dca69))
* **release:** drop deprecated `verified:` from Homebrew cask url stanza ([#714](https://github.com/markrahq/markra/issues/714)) ([0800a2b](https://github.com/markrahq/markra/commit/0800a2bb1e7b9923bd33dc3a177d0a631e40c48a))

## [2.10.3](https://github.com/markrahq/markra/compare/v2.10.2...v2.10.3) (2026-09-04)

### Bug Fixes

* **editor:** keep IME input inside table headers ([#709](https://github.com/markrahq/markra/issues/709)) ([11610d2](https://github.com/markrahq/markra/commit/11610d24793494ea53590b24359711a2c855224b))
* stabilize Windows frontmatter input and window sizing ([#707](https://github.com/markrahq/markra/issues/707)) ([c5ffb7a](https://github.com/markrahq/markra/commit/c5ffb7a52e860f19b4dbf0e8800eb27160c0ed34)), closes [#706](https://github.com/markrahq/markra/issues/706)

## [2.10.2](https://github.com/markrahq/markra/compare/v2.10.1...v2.10.2) (2026-08-30)

### Bug Fixes

* **app:** keep document status outside editor content ([#705](https://github.com/markrahq/markra/issues/705)) ([4da5a1a](https://github.com/markrahq/markra/commit/4da5a1a9924f5453dba4e45b28ef489477196d43)), closes [#704](https://github.com/markrahq/markra/issues/704)
* **editor:** recognize autolinks with port numbers ([#703](https://github.com/markrahq/markra/issues/703)) ([8a9c7fb](https://github.com/markrahq/markra/commit/8a9c7fb607f54fb62c9ee250a03d79343f3b09ab)), closes [#702](https://github.com/markrahq/markra/issues/702)

## [2.10.1](https://github.com/markrahq/markra/compare/v2.10.0...v2.10.1) (2026-08-29)

### Features

* replace self-drawn menubar with Base UI Menubar for hover switching ([#699](https://github.com/markrahq/markra/issues/699)) ([e0fb843](https://github.com/markrahq/markra/commit/e0fb843fb804d54ca2a46bedbbcc8fa241033bd6))

### Bug Fixes

* **editor:** keep visual line clicks aligned ([#701](https://github.com/markrahq/markra/issues/701)) ([bf4a185](https://github.com/markrahq/markra/commit/bf4a1852f3211f4c1c89a7dc785a0d4fd463e370)), closes [#700](https://github.com/markrahq/markra/issues/700)
* **editor:** render math in visual table cells ([#698](https://github.com/markrahq/markra/issues/698)) ([60ea1ac](https://github.com/markrahq/markra/commit/60ea1acffc142fffaca932828c8b7b55e0af1dbb)), closes [#697](https://github.com/markrahq/markra/issues/697)

## [2.10.0](https://github.com/markrahq/markra/compare/v2.9.0...v2.10.0) (2026-08-26)

### Features

* **ai:** add append action to editing previews ([#690](https://github.com/markrahq/markra/issues/690)) ([c8585cf](https://github.com/markrahq/markra/commit/c8585cf9e6b674ebe76aaef8d7528fb865cb973f))
* **app:** add last-tab window close option ([#695](https://github.com/markrahq/markra/issues/695)) ([bcb5516](https://github.com/markrahq/markra/commit/bcb551614193ec8c056d9eb8822638bc59402068))
* **desktop:** self-drawn titlebar on Linux ([#692](https://github.com/markrahq/markra/issues/692)) ([a0513e2](https://github.com/markrahq/markra/commit/a0513e2e0c36d0bb479af4c1a8d9df51db0af689))
* **search:** unify workspace file and content search ([#694](https://github.com/markrahq/markra/issues/694)) ([ec40cd7](https://github.com/markrahq/markra/commit/ec40cd7d2920b01944510f9e911b8e4962d84335))
* **settings:** add interface zoom and larger text sizes ([#691](https://github.com/markrahq/markra/issues/691)) ([35e8659](https://github.com/markrahq/markra/commit/35e86591164a1bdb1af06c6a0c33348b404131f7)), closes [#682](https://github.com/markrahq/markra/issues/682)
* **updater:** support Windows portable updates ([#686](https://github.com/markrahq/markra/issues/686)) ([a5a44a6](https://github.com/markrahq/markra/commit/a5a44a63247a5dddcc455ef325be1a68be7bf54c)), closes [#681](https://github.com/markrahq/markra/issues/681)

### Bug Fixes

* **app:** report attachment open failures ([#689](https://github.com/markrahq/markra/issues/689)) ([9c7a88e](https://github.com/markrahq/markra/commit/9c7a88eab85cf92bf8e92fcbff1c3d227b15067e))

## [2.9.0](https://github.com/markrahq/markra/compare/v2.8.0...v2.9.0) (2026-08-23)

### Features

* **macos:** add Finder Quick Look previews ([#685](https://github.com/markrahq/markra/issues/685)) ([a081865](https://github.com/markrahq/markra/commit/a0818653fe127368cf19a1ab74c3fadbfbc52919))

### Bug Fixes

* **editor:** disambiguate single-character setext input ([#684](https://github.com/markrahq/markra/issues/684)) ([067b22d](https://github.com/markrahq/markra/commit/067b22d0e3525a5e6f749fca1eded03f379f5355))

## [2.8.0](https://github.com/markrahq/markra/compare/v2.7.0...v2.8.0) (2026-08-19)

### Features

* **editor:** add configurable plain text paste ([#677](https://github.com/markrahq/markra/issues/677)) ([24ec8c1](https://github.com/markrahq/markra/commit/24ec8c11aabde799f275efd2e4dadceabdf87156))
* **windows:** add Explorer context menu integration ([#670](https://github.com/markrahq/markra/issues/670)) ([73c42eb](https://github.com/markrahq/markra/commit/73c42eb6d361cb05e889c1485996ad19767ac5c0)), closes [#659](https://github.com/markrahq/markra/issues/659)

### Bug Fixes

* **editor:** align code language selector with themes ([#669](https://github.com/markrahq/markra/issues/669)) ([81de483](https://github.com/markrahq/markra/commit/81de483ff57eb8e64ac6fe3856a74b01dbab4fa1)), closes [#668](https://github.com/markrahq/markra/issues/668)
* **editor:** normalize mixed inline formatting ([#680](https://github.com/markrahq/markra/issues/680)) ([330321e](https://github.com/markrahq/markra/commit/330321e62154634b9f4424112ad802ff61bba6dd))
* **editor:** preserve line breaks after whole-line selection ([#679](https://github.com/markrahq/markra/issues/679)) ([d10b724](https://github.com/markrahq/markra/commit/d10b7246b755eaa11214000b00286b6d73571d05))
* **editor:** prevent editor control overlap ([#672](https://github.com/markrahq/markra/issues/672)) ([ddee266](https://github.com/markrahq/markra/commit/ddee2660bc70c2bdc652532c2789dbb5b97a30c5))
* **editor:** restore paragraph spacing between blocks ([#678](https://github.com/markrahq/markra/issues/678)) ([3264b76](https://github.com/markrahq/markra/commit/3264b76d9acd0bdf2e31dbd943486890846c9272))

## [2.7.0](https://github.com/markrahq/markra/compare/v2.6.0...v2.7.0) (2026-08-16)

### Features

* **editor:** highlight location after view switches ([#664](https://github.com/markrahq/markra/issues/664)) ([5dbf7ac](https://github.com/markrahq/markra/commit/5dbf7ace6187c5a225beb0b54c7ae9b0f4116464)), closes [#656](https://github.com/markrahq/markra/issues/656)

### Bug Fixes

* **app:** keep create menu inside viewport ([#666](https://github.com/markrahq/markra/issues/666)) ([f8b27f0](https://github.com/markrahq/markra/commit/f8b27f0293f6fa633134839cb30204f18747b1d3)), closes [#665](https://github.com/markrahq/markra/issues/665)

## [2.6.0](https://github.com/markrahq/markra/compare/v2.5.6...v2.6.0) (2026-08-13)

### Features

* **ai:** add bulk model selection ([#661](https://github.com/markrahq/markra/issues/661)) ([118749d](https://github.com/markrahq/markra/commit/118749d1e78284bc05e0c9e60841c077f5d0d41b))
* **logging:** add configurable log levels ([#660](https://github.com/markrahq/markra/issues/660)) ([66baace](https://github.com/markrahq/markra/commit/66baaced457a896c36b1584e948d606dacf4bb21)), closes [#648](https://github.com/markrahq/markra/issues/648)

### Bug Fixes

* **editor:** stabilize math preview scrolling ([#657](https://github.com/markrahq/markra/issues/657)) ([6fdf3d4](https://github.com/markrahq/markra/commit/6fdf3d4329b5df2f8ddac2bbee5ac3d8ef6cf2d6)), closes [#654](https://github.com/markrahq/markra/issues/654)

## [2.5.6](https://github.com/markrahq/markra/compare/v2.5.5...v2.5.6) (2026-08-08)

### Bug Fixes

* **editor:** align heading block controls ([#653](https://github.com/markrahq/markra/issues/653)) ([a0b49b5](https://github.com/markrahq/markra/commit/a0b49b5b3b7f5c2a97a316c03a52a074f9720283)), closes [#650](https://github.com/markrahq/markra/issues/650)
* **editor:** preserve selection across view modes ([#655](https://github.com/markrahq/markra/issues/655)) ([64727b1](https://github.com/markrahq/markra/commit/64727b1fa0a7ecda129afa5d71082abe3265567a)), closes [#649](https://github.com/markrahq/markra/issues/649)

## [2.5.5](https://github.com/markrahq/markra/compare/v2.5.4...v2.5.5) (2026-08-05)

### Bug Fixes

* **editor:** preserve rich HTML paste formatting ([#645](https://github.com/markrahq/markra/issues/645)) ([cc57430](https://github.com/markrahq/markra/commit/cc5743084246c1a1f97df2b4ad894f95d2f20e9f)), closes [#631](https://github.com/markrahq/markra/issues/631)

## [2.5.4](https://github.com/markrahq/markra/compare/v2.5.3...v2.5.4) (2026-08-04)

### Bug Fixes

* **editor:** refresh deferred Markdown rendering ([#641](https://github.com/markrahq/markra/issues/641)) ([c642fe0](https://github.com/markrahq/markra/commit/c642fe0cb10029eb89237054414dde801d534e59))

## [2.5.3](https://github.com/markrahq/markra/compare/v2.5.2...v2.5.3) (2026-08-03)

### Bug Fixes

* **app:** keep deferred outline visible while editing ([#640](https://github.com/markrahq/markra/issues/640)) ([6e341ff](https://github.com/markrahq/markra/commit/6e341ff537647527e246bac6cc0b913e228d1340)), closes [#639](https://github.com/markrahq/markra/issues/639)

## [2.5.2](https://github.com/markrahq/markra/compare/v2.5.1...v2.5.2) (2026-08-03)

### Bug Fixes

* **editor:** preserve authored blank line height ([#637](https://github.com/markrahq/markra/issues/637)) ([9d905cd](https://github.com/markrahq/markra/commit/9d905cd738b8e362db1f53786757a6dc58ae1011))
* **editor:** resolve code block interaction issues ([#635](https://github.com/markrahq/markra/issues/635)) ([015b5ee](https://github.com/markrahq/markra/commit/015b5ee221c899a4beb2e03d4fa009f12ec4a238)), closes [#631](https://github.com/markrahq/markra/issues/631)

### Performance Improvements

* **editor:** reduce live preview typing latency ([#638](https://github.com/markrahq/markra/issues/638)) ([5ec7d7b](https://github.com/markrahq/markra/commit/5ec7d7b644b76c2ca7654f74e87c883c68bbff76)), closes [#636](https://github.com/markrahq/markra/issues/636)

## [2.5.1](https://github.com/markrahq/markra/compare/v2.5.0...v2.5.1) (2026-08-02)

### Bug Fixes

* **editor:** align indented code block chrome ([#629](https://github.com/markrahq/markra/issues/629)) ([8a592c5](https://github.com/markrahq/markra/commit/8a592c514d7afd1adf63607e913fba4ee49e7020))
* **editor:** remove excess Mermaid preview spacing ([#633](https://github.com/markrahq/markra/issues/633)) ([5cd0a38](https://github.com/markrahq/markra/commit/5cd0a381fcc9971fbb9066b5627237c281301bbc))
* **editor:** stabilize blank lines across preview blocks ([#630](https://github.com/markrahq/markra/issues/630)) ([8866a0f](https://github.com/markrahq/markra/commit/8866a0f47633ea75efc21a0d167515dc92e95893))
* **editor:** stabilize visual table line breaks ([#634](https://github.com/markrahq/markra/issues/634)) ([7733205](https://github.com/markrahq/markra/commit/773320529b9661577a6c0bc2b05d4bb154152f0d))
* **editor:** support line breaks in visual table cells ([#632](https://github.com/markrahq/markra/issues/632)) ([3056b20](https://github.com/markrahq/markra/commit/3056b207b5e37d96950b71e24c141c6bc1ff5f12))

## [2.5.0](https://github.com/markrahq/markra/compare/v2.4.0...v2.5.0) (2026-08-01)

### Features

* **export:** add portable Markdown bundles ([#626](https://github.com/markrahq/markra/issues/626)) ([f2c3b90](https://github.com/markrahq/markra/commit/f2c3b90c874530c9a82357b11ca4fda303054aed)), closes [#619](https://github.com/markrahq/markra/issues/619)
* **release:** add Arch Linux package ([#621](https://github.com/markrahq/markra/issues/621)) ([9e70bba](https://github.com/markrahq/markra/commit/9e70bba57100a9089c10928763d3c913365e41fc))

### Bug Fixes

* **editor:** align block controls and list interactions ([#627](https://github.com/markrahq/markra/issues/627)) ([2556ac7](https://github.com/markrahq/markra/commit/2556ac76dd875103e2c219b5ffa5cb1a296ac753)), closes [#624](https://github.com/markrahq/markra/issues/624)
* **editor:** preserve list formatting on context paste ([#622](https://github.com/markrahq/markra/issues/622)) ([ca099d3](https://github.com/markrahq/markra/commit/ca099d38644925ae27fcb432b7955b35cf0b4ca7)), closes [#620](https://github.com/markrahq/markra/issues/620)
* **editor:** stabilize blank-line editing ([#625](https://github.com/markrahq/markra/issues/625)) ([62ace2d](https://github.com/markrahq/markra/commit/62ace2d4487d4ff7e865aae56709c9e2ba3d2657)), closes [#623](https://github.com/markrahq/markra/issues/623) [#623](https://github.com/markrahq/markra/issues/623)

## [2.4.0](https://github.com/markrahq/markra/compare/v2.3.3...v2.4.0) (2026-07-31)

### Features

* **ai:** add workspace AGENTS and skills ([#617](https://github.com/markrahq/markra/issues/617)) ([e2d2348](https://github.com/markrahq/markra/commit/e2d234889c5cefc5f6fcbe63159eee14cb578157))
* **editor:** add zoomable image viewer ([#618](https://github.com/markrahq/markra/issues/618)) ([4a57b28](https://github.com/markrahq/markra/commit/4a57b281b31c6188d3a9a2303ea1c3aa2ff7ea62)), closes [#610](https://github.com/markrahq/markra/issues/610)

## [2.3.3](https://github.com/markrahq/markra/compare/v2.3.2...v2.3.3) (2026-07-31)

### Bug Fixes

* **editor:** anchor input in empty table cells ([#616](https://github.com/markrahq/markra/issues/616)) ([18eecbd](https://github.com/markrahq/markra/commit/18eecbdadb94825aa0a2dccc34de60c88f7ab079))

## [2.3.2](https://github.com/markrahq/markra/compare/v2.3.1...v2.3.2) (2026-07-31)

### Bug Fixes

* **editor:** handle shifted-digit menu shortcuts ([#614](https://github.com/markrahq/markra/issues/614)) ([528077f](https://github.com/markrahq/markra/commit/528077f44aa408d3dc069b5c82bce09704a2be42)), closes [#611](https://github.com/markrahq/markra/issues/611)
* **web:** keep sidebar toggle available when collapsed ([#615](https://github.com/markrahq/markra/issues/615)) ([ae43cef](https://github.com/markrahq/markra/commit/ae43cef5fdd522552e14cd0f6cc0cb76c9d69aef))

## [2.3.1](https://github.com/markrahq/markra/compare/v2.3.0...v2.3.1) (2026-07-31)

### Bug Fixes

* **editor:** keep slash menu selection visible ([#612](https://github.com/markrahq/markra/issues/612)) ([1f1f6f3](https://github.com/markrahq/markra/commit/1f1f6f3b01894578fa1f8d7fe051ac7d6ac69b46))
* **editor:** open inserted tables in visual mode ([#613](https://github.com/markrahq/markra/issues/613)) ([6f7c767](https://github.com/markrahq/markra/commit/6f7c767334b3f71946025737c1f0f507ea7b149b))

## [2.3.0](https://github.com/markrahq/markra/compare/v2.2.0...v2.3.0) (2026-07-30)

### Features

* **settings:** add storage-backed settings backups ([#604](https://github.com/markrahq/markra/issues/604)) ([638962b](https://github.com/markrahq/markra/commit/638962bd0c80c6321529c1bb829542beffb8e067)), closes [#603](https://github.com/markrahq/markra/issues/603)

### Bug Fixes

* **ai:** extract inline thinking tags ([#607](https://github.com/markrahq/markra/issues/607)) ([1ab9747](https://github.com/markrahq/markra/commit/1ab974794118febc8c67ee66684a0638e18d11c1))
* **editor:** keep emptied table cells blank ([#608](https://github.com/markrahq/markra/issues/608)) ([cc18d50](https://github.com/markrahq/markra/commit/cc18d50a10ad1730f0c812208c953a20359301a9))

## [2.2.0](https://github.com/markrahq/markra/compare/v2.1.0...v2.2.0) (2026-07-29)

### Features

* **export:** add configurable document fonts ([#599](https://github.com/markrahq/markra/issues/599)) ([0512c9a](https://github.com/markrahq/markra/commit/0512c9a84c30053f3b0ed143c9a3803ac15e1a40))

### Bug Fixes

* **editor:** improve dark theme contrast ([#602](https://github.com/markrahq/markra/issues/602)) ([e44cce5](https://github.com/markrahq/markra/commit/e44cce5adf01305038d75609bd69cee238674e62)), closes [#601](https://github.com/markrahq/markra/issues/601)

## [2.1.0](https://github.com/markrahq/markra/compare/v2.0.0...v2.1.0) (2026-07-28)

### Features

* **editor:** add Mermaid preview fullscreen control ([#597](https://github.com/markrahq/markra/issues/597)) ([8eedebf](https://github.com/markrahq/markra/commit/8eedebf074f03ee020c3b8f996e633e080d6be5a)), closes [#593](https://github.com/markrahq/markra/issues/593)
* **editor:** add task list and today slash commands ([#596](https://github.com/markrahq/markra/issues/596)) ([c274768](https://github.com/markrahq/markra/commit/c27476845055e710e1d82da3e509e2dc13896667)), closes [#584](https://github.com/markrahq/markra/issues/584)

### Bug Fixes

* **editor:** sync visual table edits to markdown ([#598](https://github.com/markrahq/markra/issues/598)) ([8c56cb1](https://github.com/markrahq/markra/commit/8c56cb1957f9b24e609e20703b414b063ef129fd))
* **windows:** open new windows from shortcuts and drops ([#595](https://github.com/markrahq/markra/issues/595)) ([ca9558d](https://github.com/markrahq/markra/commit/ca9558d7917c4e9785170b17ab82e8b1d0a31759))

## [2.0.0](https://github.com/markrahq/markra/compare/v1.7.4...v2.0.0) (2026-07-28)

### Features

* **app:** add collapsible file list controls and dropped file tab option ([#578](https://github.com/markrahq/markra/issues/578), [#588](https://github.com/markrahq/markra/issues/588))
* **app:** add safe unused image cleanup ([#567](https://github.com/markrahq/markra/issues/567))
* **app:** unify default fonts across platforms ([#586](https://github.com/markrahq/markra/issues/586))
* **desktop:** add adaptive macOS app icon ([#523](https://github.com/markrahq/markra/issues/523))
* **editor:** replace Milkdown with CodeMirror and restore feature parity
* **editor:** add Typewriter and Vim modes ([#557](https://github.com/markrahq/markra/issues/557), [#568](https://github.com/markrahq/markra/issues/568))
* **editor:** improve frontmatter, reference, code paste, and slash-menu editing ([#589](https://github.com/markrahq/markra/issues/589))
* **settings:** add custom theme and Markdown marker controls ([#577](https://github.com/markrahq/markra/issues/577), [#582](https://github.com/markrahq/markra/issues/582))
* **shortcuts:** support Alt-only keybindings ([#573](https://github.com/markrahq/markra/issues/573))
* **updater:** add preview release channel

### Bug Fixes

* **app:** isolate editor mode changes by tab ([#585](https://github.com/markrahq/markra/issues/585))
* **editor:** stabilize code blocks, headings, tables, links, images, and Mermaid editing
* **editor:** improve caret, selection, drag, spellcheck, and IME behavior
* **settings:** show active sidebar category ([#592](https://github.com/markrahq/markra/issues/592))
* **release:** improve prerelease, Homebrew, and Debian packaging

## [2.0.0-beta.9](https://github.com/markrahq/markra/compare/v2.0.0-beta.8...v2.0.0-beta.9) (2026-07-28)

### Bug Fixes

* **settings:** show active sidebar category ([#592](https://github.com/markrahq/markra/issues/592)) ([8306eb2](https://github.com/markrahq/markra/commit/8306eb26b6d6cc5082f1b17da61b0c155ac04d43))

## [2.0.0-beta.8](https://github.com/markrahq/markra/compare/v2.0.0-beta.7...v2.0.0-beta.8) (2026-07-27)

### Bug Fixes

* **editor:** make heading marker hiding opt-in ([#590](https://github.com/markrahq/markra/issues/590)) ([33a355e](https://github.com/markrahq/markra/commit/33a355e4a0205a9a6d129998d41dcb118a3f2598)), closes [#580](https://github.com/markrahq/markra/issues/580)
* **editor:** stabilize code block caret alignment ([#591](https://github.com/markrahq/markra/issues/591)) ([b489762](https://github.com/markrahq/markra/commit/b4897620d5aca8e90d076a3c672f57aa16ea3ea4))

## [2.0.0-beta.7](https://github.com/markrahq/markra/compare/v2.0.0-beta.6...v2.0.0-beta.7) (2026-07-26)

### Features

* **app:** add dropped file tab option ([#588](https://github.com/markrahq/markra/issues/588)) ([85df305](https://github.com/markrahq/markra/commit/85df305ab4a7c35e32f5f03aff5d7425e34a1fee)), closes [#576](https://github.com/markrahq/markra/issues/576)
* **editor:** add heading theme tokens ([#587](https://github.com/markrahq/markra/issues/587)) ([f304ff9](https://github.com/markrahq/markra/commit/f304ff9053d4e9babf675b87232b969d818fdbd9))
* **editor:** support Chinese slash-menu trigger ([#589](https://github.com/markrahq/markra/issues/589)) ([f40a6b9](https://github.com/markrahq/markra/commit/f40a6b95444b5c46293a4f5a00f5c0be9c9ba80d))

## [2.0.0-beta.6](https://github.com/markrahq/markra/compare/v2.0.0-beta.5...v2.0.0-beta.6) (2026-07-26)

### Features

* **app:** unify default fonts across platforms ([#586](https://github.com/markrahq/markra/issues/586)) ([b0a9b96](https://github.com/markrahq/markra/commit/b0a9b9633232607cc5c648d264af91cb9f72ec94))
* **editor:** add Markdown marker reveal preference ([#582](https://github.com/markrahq/markra/issues/582)) ([7060297](https://github.com/markrahq/markra/commit/706029704c414eb8899bf9b0f6e3ae4e5ade566e)), closes [#580](https://github.com/markrahq/markra/issues/580)

### Bug Fixes

* **app:** isolate editor mode changes by tab ([#585](https://github.com/markrahq/markra/issues/585)) ([0dbf56c](https://github.com/markrahq/markra/commit/0dbf56c097175a0e240746d3c1330116bee6a4b4))
* **editor:** tighten table preview spacing ([#583](https://github.com/markrahq/markra/issues/583)) ([9a8d602](https://github.com/markrahq/markra/commit/9a8d602a582c2e5b5ad6b9016e6b4b161946137a))

## [2.0.0-beta.5](https://github.com/markrahq/markra/compare/v2.0.0-beta.4...v2.0.0-beta.5) (2026-07-26)

### Features

* **app:** add collapsible file list controls ([#578](https://github.com/markrahq/markra/issues/578)) ([5c06c29](https://github.com/markrahq/markra/commit/5c06c294e6b3742a82a88e7262bd948ee61bffc5)), closes [#575](https://github.com/markrahq/markra/issues/575)
* **settings:** add custom theme toggle ([#577](https://github.com/markrahq/markra/issues/577)) ([e90f862](https://github.com/markrahq/markra/commit/e90f862b02768dadfead21c0bbef61f83022464e))
* **shortcuts:** support Alt-only keybindings ([#573](https://github.com/markrahq/markra/issues/573)) ([0d9216f](https://github.com/markrahq/markra/commit/0d9216f3a0db59f49d05f8d202c43635e4b110a3))

## [2.0.0-beta.4](https://github.com/markrahq/markra/compare/v2.0.0-beta.3...v2.0.0-beta.4) (2026-07-25)

### Bug Fixes

* **editor:** stabilize fenced code block editing ([#572](https://github.com/markrahq/markra/issues/572)) ([bc7f281](https://github.com/markrahq/markra/commit/bc7f2817a0067a70094ad09d045233daeb519cbf)), closes [#570](https://github.com/markrahq/markra/issues/570)

## [2.0.0-beta.3](https://github.com/markrahq/markra/compare/v2.0.0-beta.2...v2.0.0-beta.3) (2026-07-25)

### Features

* **editor:** add CodeMirror Vim mode ([#568](https://github.com/markrahq/markra/issues/568)) ([8d59edc](https://github.com/markrahq/markra/commit/8d59edcb5b3b7c27f25a11c8374a11d2e85aaf36)), closes [#29](https://github.com/markrahq/markra/issues/29)

### Bug Fixes

* **editor:** mute Markdown syntax markers ([#569](https://github.com/markrahq/markra/issues/569)) ([e55b596](https://github.com/markrahq/markra/commit/e55b5969ffa88d8e1c6d66a360fc656f5a1dbc49))

## [2.0.0-beta.2](https://github.com/markrahq/markra/compare/v2.0.0-beta.1...v2.0.0-beta.2) (2026-07-25)

### Features

* **app:** add safe unused image cleanup ([#567](https://github.com/markrahq/markra/issues/567)) ([e2fe13c](https://github.com/markrahq/markra/commit/e2fe13c6d46e73b20437e740c402b0291b4a2bd9)), closes [#366](https://github.com/markrahq/markra/issues/366)
* **desktop:** add adaptive macOS app icon ([#523](https://github.com/markrahq/markra/issues/523)) ([fe2eb2b](https://github.com/markrahq/markra/commit/fe2eb2b903de444f8d140b36eda07cd32ea777f6))
* **editor:** add typewriter mode ([#557](https://github.com/markrahq/markra/issues/557)) ([41b83ba](https://github.com/markrahq/markra/commit/41b83ba58fbd14aee8d9a75835fef02c8b116f23))

## [2.0.0-beta.1](https://github.com/markrahq/markra/compare/v2.0.0-alpha.11...v2.0.0-beta.1) (2026-07-24)

### Bug Fixes

* resolve outstanding issue regressions ([#566](https://github.com/markrahq/markra/issues/566)) ([8b50423](https://github.com/markrahq/markra/commit/8b50423ded92126bc958229f82d83fc347f86fe8))

## [2.0.0-alpha.11](https://github.com/markrahq/markra/compare/v2.0.0-alpha.10...v2.0.0-alpha.11) (2026-07-24)

### Bug Fixes

* **editor:** preserve source while dragging selections ([dd4a2fc](https://github.com/markrahq/markra/commit/dd4a2fcff0bc2acecea6de4a57335c8628872ffe))

## [2.0.0-alpha.10](https://github.com/markrahq/markra/compare/v2.0.0-alpha.9...v2.0.0-alpha.10) (2026-07-24)

### Bug Fixes

* **editor:** preserve Mermaid source selections ([#565](https://github.com/markrahq/markra/issues/565)) ([e089a55](https://github.com/markrahq/markra/commit/e089a5537b7718b4749e1b9119ff1b46c01246ec))
* **editor:** restore Mermaid zoom interactions ([#564](https://github.com/markrahq/markra/issues/564)) ([ebfacef](https://github.com/markrahq/markra/commit/ebfacef80de038fa7822aeed51b23bf1251544fd)), closes [#563](https://github.com/markrahq/markra/issues/563)

## [2.0.0-alpha.9](https://github.com/markrahq/markra/compare/v2.0.0-alpha.8...v2.0.0-alpha.9) (2026-07-24)

### Bug Fixes

* **editor:** stabilize image previews during IME input ([7f38cf9](https://github.com/markrahq/markra/commit/7f38cf943923882a4eb3792297bf2c37cb309677))

## [2.0.0-alpha.8](https://github.com/markrahq/markra/compare/v2.0.0-alpha.7...v2.0.0-alpha.8) (2026-07-23)

### Bug Fixes

* **editor:** accept short GFM table delimiters ([cb38a7e](https://github.com/markrahq/markra/commit/cb38a7e7cfeb9a260a8f2c7416b619c7429a76da))
* **editor:** exclude fold controls from selections ([624326c](https://github.com/markrahq/markra/commit/624326cea0a13b6822f6ce43981efa3ad1d96910))
* **editor:** stabilize heading selection source ([f33a81c](https://github.com/markrahq/markra/commit/f33a81c275dff7249f664032eb1562902f73c420))

## [2.0.0-alpha.7](https://github.com/markrahq/markra/compare/v2.0.0-alpha.6...v2.0.0-alpha.7) (2026-07-23)

### Features

* **editor:** make frontmatter cards directly editable ([60e3baf](https://github.com/markrahq/markra/commit/60e3baf1b88db262eb24009da8a343090370167b))

### Bug Fixes

* **editor:** remove frontmatter cards at visual boundaries ([e899b9e](https://github.com/markrahq/markra/commit/e899b9e8546bdab2bfc83a47e9a300f5a8c9ef46))

## [2.0.0-alpha.6](https://github.com/markrahq/markra/compare/v2.0.0-alpha.5...v2.0.0-alpha.6) (2026-07-22)

### Features

* **editor:** detect pasted code blocks ([2f95a5a](https://github.com/markrahq/markra/commit/2f95a5ad5dfc0e5e38a2997921070b5956f277d2))
* **editor:** show pointer for modifier link navigation ([e755b9c](https://github.com/markrahq/markra/commit/e755b9ca9613e17af3970d1afed26c4086423cb9))

### Bug Fixes

* **editor:** align code block borders ([7ea3dc8](https://github.com/markrahq/markra/commit/7ea3dc8d506d63870b23296e878090236e1fd585))
* **editor:** keep code language selector visible ([45405f9](https://github.com/markrahq/markra/commit/45405f9ef19e7433c92ba91f3e59b99866ff8f0f))
* **editor:** let live preview resolve link targets through the host app ([#560](https://github.com/markrahq/markra/issues/560)) ([ecd7dda](https://github.com/markrahq/markra/commit/ecd7ddab311309c06b0e7e49bf456133a1e2daea)), closes [markrahq/markra#559](https://github.com/markrahq/markra/issues/559)
* **editor:** stabilize link and image input boundaries ([cc23c91](https://github.com/markrahq/markra/commit/cc23c9197f50d7bdfd5f6a0d8ba636896165e5d2))

## [2.0.0-alpha.5](https://github.com/markrahq/markra/compare/v2.0.0-alpha.4...v2.0.0-alpha.5) (2026-07-22)

### Features

* **editor:** support footnote and reference source editing ([2751bcc](https://github.com/markrahq/markra/commit/2751bccc57faa8ef572b72fc8d271dc5de0a6c30))

### Bug Fixes

* **editor:** keep heading controls outside text flow ([76b8ccb](https://github.com/markrahq/markra/commit/76b8ccb41abb2fd0fcb1049ffee546ddbb4e455e))
* **editor:** preserve pasted code source ([3415cbd](https://github.com/markrahq/markra/commit/3415cbdb6b1089910d584d928d22f77bfff8c0b3))
* **editor:** prevent IME selection flicker ([09fe15b](https://github.com/markrahq/markra/commit/09fe15bc3202e04405ce1a6d695af075e62b39b6))
* **editor:** restore visual code block editing ([4842317](https://github.com/markrahq/markra/commit/4842317ec629c60e4319bf9ec15e6a567909cb2f))
* **editor:** reveal heading source while editing ([6ed8495](https://github.com/markrahq/markra/commit/6ed849525a9cb1d417a3d76871ae182b23800731))

## [2.0.0-alpha.4](https://github.com/markrahq/markra/compare/v2.0.0-alpha.3...v2.0.0-alpha.4) (2026-07-22)

### Bug Fixes

* **build:** support desktop ES2022 target ([6a61c91](https://github.com/markrahq/markra/commit/6a61c91598e3b3dd992e8b140dad5c068a58f91c))

## [2.0.0-alpha.3](https://github.com/markrahq/markra/compare/v2.0.0-alpha.2...v2.0.0-alpha.3) (2026-07-22)

### Bug Fixes

* **app:** separate heading block controls ([4de49d4](https://github.com/markrahq/markra/commit/4de49d4583499cc971d13ac1e5f36e8efcd309d4))
* **editor:** allow selection across visual tables ([52cc31f](https://github.com/markrahq/markra/commit/52cc31f2b3e055a3bbf30395bc5b452159abaccb))
* **editor:** preserve nested block move styling ([499eb4d](https://github.com/markrahq/markra/commit/499eb4d87259e2665e03addc1cafe47ad2d49d1c))
* **editor:** reveal complete inline wrappers ([c161d95](https://github.com/markrahq/markra/commit/c161d95438ed3408633243d8184d1ca0b6030f9a))
* **release:** exclude deb package internals ([e5b038f](https://github.com/markrahq/markra/commit/e5b038f15414f1e58a17e5b5e65b17994c62c16e))

## [2.0.0-alpha.2](https://github.com/markrahq/markra/compare/v2.0.0-alpha.1...v2.0.0-alpha.2) (2026-07-21)

### Bug Fixes

* **editor:** activate spellcheck after preference load ([3b38a85](https://github.com/markrahq/markra/commit/3b38a8534a61435d50ce8740f8ffdaaa6eef3a58))

## [2.0.0-alpha.1](https://github.com/markrahq/markra/compare/v2.0.0-alpha.0...v2.0.0-alpha.1) (2026-07-21)

### Features

* **updater:** add preview release channel ([f810809](https://github.com/markrahq/markra/commit/f8108092e94505854d3d0d35290675c983ade154))

### Bug Fixes

* **editor:** keep typed horizontal rules editable ([a106b38](https://github.com/markrahq/markra/commit/a106b38237fd1d3336096f8f76c9a4b52c4efc36))
* **editor:** render horizontal rules as one line ([957dee0](https://github.com/markrahq/markra/commit/957dee0381836174a0e8efce9e72ad0b534eacf4))
* **editor:** support pointer block dragging ([38629d3](https://github.com/markrahq/markra/commit/38629d3fd4c279526c6c4e4a6156abf76646dcef))

## [2.0.0-alpha.0](https://github.com/markrahq/markra/compare/v1.7.4...v2.0.0-alpha.0) (2026-07-21)

### Features

* **editor:** replace Milkdown with CodeMirror ([d364b39](https://github.com/markrahq/markra/commit/d364b3948141188cdc6a4e48006d177650285600))
* **editor:** restore CodeMirror feature parity ([2581000](https://github.com/markrahq/markra/commit/2581000277d343205e6205b235bf553d7012e23c))

### Bug Fixes

* **release:** skip Homebrew updates for prereleases ([fe43fd2](https://github.com/markrahq/markra/commit/fe43fd20159291168b04f0501c4f2eedf1c77ad6))

## [1.7.4](https://github.com/markrahq/markra/compare/v1.7.3...v1.7.4) (2026-07-19)

### Features

* **editor:** add source line numbers ([#555](https://github.com/markrahq/markra/issues/555)) ([81c6174](https://github.com/markrahq/markra/commit/81c617419a628d8a97e891bab7e3426442e8aa2d)), closes [#537](https://github.com/markrahq/markra/issues/537)

### Bug Fixes

* **app:** preserve local links when moving notes ([#558](https://github.com/markrahq/markra/issues/558)) ([26bf651](https://github.com/markrahq/markra/commit/26bf65112beded2bea438e581a1f27a75fce0e84)), closes [#556](https://github.com/markrahq/markra/issues/556)

## [1.7.3](https://github.com/markrahq/markra/compare/v1.7.2...v1.7.3) (2026-07-17)

### Bug Fixes

* **ai:** allow inline chat to reuse agent model ([#554](https://github.com/markrahq/markra/issues/554)) ([f1d4ef4](https://github.com/markrahq/markra/commit/f1d4ef4bc2e64b576a151de9d3f3e81351a147a0))
* **ai:** include client version in ACP initialization ([#553](https://github.com/markrahq/markra/issues/553)) ([bcbff80](https://github.com/markrahq/markra/commit/bcbff8045f4c1379d75d6f6420cf61117808b8fc)), closes [#544](https://github.com/markrahq/markra/issues/544)
* **editor:** render paired inline HTML tags ([#550](https://github.com/markrahq/markra/issues/550)) ([5513ae2](https://github.com/markrahq/markra/commit/5513ae2e95f1334396b0c1279d81a953a3f304a4)), closes [#543](https://github.com/markrahq/markra/issues/543)
* **editor:** stabilize visual markdown escaping ([#548](https://github.com/markrahq/markra/issues/548)) ([c5a260e](https://github.com/markrahq/markra/commit/c5a260e133861fc1295c00f1afd64dc65957a5ae)), closes [#542](https://github.com/markrahq/markra/issues/542)
* **export:** improve numeral rendering in exported documents ([#552](https://github.com/markrahq/markra/issues/552)) ([711f2dd](https://github.com/markrahq/markra/commit/711f2dd3b6c01e6b4742acd6f6ff5349823d085b))

## [1.7.2](https://github.com/markrahq/markra/compare/v1.7.1...v1.7.2) (2026-07-17)

### Bug Fixes

* **app:** stabilize quick open keyboard navigation ([#546](https://github.com/markrahq/markra/issues/546)) ([199e5f4](https://github.com/markrahq/markra/commit/199e5f4ec5f25b6c0312be78477a5f64b85f6b14))
* **settings:** clarify shortcut conflicts ([#545](https://github.com/markrahq/markra/issues/545)) ([f33cd6c](https://github.com/markrahq/markra/commit/f33cd6c3be4c2c3b6eca93a4b3249045ca2cecba)), closes [#540](https://github.com/markrahq/markra/issues/540)
* **sync:** avoid duplicate WebDAV path separators ([#547](https://github.com/markrahq/markra/issues/547)) ([6003375](https://github.com/markrahq/markra/commit/60033757c3c8ebc0fd09d895bb7598998c7fbb4c))

## [1.7.1](https://github.com/markrahq/markra/compare/v1.7.0...v1.7.1) (2026-07-16)

### Bug Fixes

* **app:** repair titlebar and AI panel layering ([#539](https://github.com/markrahq/markra/issues/539)) ([f2f6f29](https://github.com/markrahq/markra/commit/f2f6f299e1a90607aa7992b057df746b0a161de5))

## [1.7.0](https://github.com/markrahq/markra/compare/v1.6.0...v1.7.0) (2026-07-16)

### Features

* **sync:** add manual sync menu command and shortcut ([#532](https://github.com/markrahq/markra/issues/532)) ([72eea92](https://github.com/markrahq/markra/commit/72eea92df8eee015157fd2635ba45be76058000b)), closes [#521](https://github.com/markrahq/markra/issues/521)

### Bug Fixes

* **app:** stabilize titlebar popovers across platforms ([#538](https://github.com/markrahq/markra/issues/538)) ([fbe8ca1](https://github.com/markrahq/markra/commit/fbe8ca1c7977890bd98ba8d0d19e120be57652fa))
* **editor:** center table controls and use Lucide icons ([#534](https://github.com/markrahq/markra/issues/534)) ([083f52c](https://github.com/markrahq/markra/commit/083f52c5fb0e89acfae36fa40418ed441bd37089))

## [1.6.0](https://github.com/markrahq/markra/compare/v1.5.1...v1.6.0) (2026-07-14)

### Features

* **editor:** add table fragment merge action ([#529](https://github.com/markrahq/markra/issues/529)) ([5802988](https://github.com/markrahq/markra/commit/58029884aea71f4fd4bd33e86da56b136ccbe171)), closes [#509](https://github.com/markrahq/markra/issues/509)
* **files:** support global and workspace ignore rules ([#530](https://github.com/markrahq/markra/issues/530)) ([8ec1fb7](https://github.com/markrahq/markra/commit/8ec1fb71c175eb6b47e99c99fe03b1127f068861)), closes [#527](https://github.com/markrahq/markra/issues/527)

## [1.5.1](https://github.com/markrahq/markra/compare/v1.5.0...v1.5.1) (2026-07-13)

### Bug Fixes

* **ai:** preserve reasoning metadata across tool calls ([#519](https://github.com/markrahq/markra/issues/519)) ([3043c47](https://github.com/markrahq/markra/commit/3043c47146a9eb36f08587d750a3d08d11c297e7))
* **editor:** avoid Safari IME cursor widgets ([#522](https://github.com/markrahq/markra/issues/522)) ([50f16a1](https://github.com/markrahq/markra/commit/50f16a1a19f6511ee9323142fd0cd86a80cb933b))

## [1.5.0](https://github.com/markrahq/markra/compare/v1.4.0...v1.5.0) (2026-07-12)

### Features

* **ai:** add chat image attachments ([#516](https://github.com/markrahq/markra/issues/516)) ([c2cb355](https://github.com/markrahq/markra/commit/c2cb35525a6446c161688b4a8f452e665f698faf))

### Bug Fixes

* **editor:** align caret during IME composition ([#517](https://github.com/markrahq/markra/issues/517)) ([f4ff1ef](https://github.com/markrahq/markra/commit/f4ff1ef09df7b648119bc54ce69059b7ceebbcd1))

## [1.4.0](https://github.com/markrahq/markra/compare/v1.3.0...v1.4.0) (2026-07-10)

### Features

* **app:** add paragraph spacing and flexible windows ([#504](https://github.com/markrahq/markra/issues/504)) ([7dfe879](https://github.com/markrahq/markra/commit/7dfe8799eed14ea7e9c4a72f42f0f1b674a2f469))
* import local files as attachments ([#506](https://github.com/markrahq/markra/issues/506)) ([d53234e](https://github.com/markrahq/markra/commit/d53234eb37e38f8f8be5a8b1e00fe3711cb381d9))

### Bug Fixes

* **desktop:** close settings with last user window ([#501](https://github.com/markrahq/markra/issues/501)) ([877a87f](https://github.com/markrahq/markra/commit/877a87f2bebe963d588e55cdc771d7c354e3b973))

## [1.3.0](https://github.com/markrahq/markra/compare/v1.2.5...v1.3.0) (2026-07-09)

### Features

* **release:** add Homebrew cask publishing ([#502](https://github.com/markrahq/markra/issues/502)) ([918fac4](https://github.com/markrahq/markra/commit/918fac4de3730331de371eeb26dc2047b02b23c4))

## [1.2.5](https://github.com/markrahq/markra/compare/v1.2.4...v1.2.5) (2026-07-09)

### Features

* **update:** surface available version in settings ([#498](https://github.com/markrahq/markra/issues/498)) ([8b0dce0](https://github.com/markrahq/markra/commit/8b0dce0c962e100269f79d04cb0ba78b82613196))

### Bug Fixes

* **app:** avoid dirty prompts for equivalent markdown ([#499](https://github.com/markrahq/markra/issues/499)) ([b7c9e92](https://github.com/markrahq/markra/commit/b7c9e928b87142c921b6466d606fca4e30bf7566))
* **app:** track clean visual markdown baselines ([#500](https://github.com/markrahq/markra/issues/500)) ([4830ba3](https://github.com/markrahq/markra/commit/4830ba302516c0fd65bba58169dd2c045fa1a819))

## [1.2.4](https://github.com/markrahq/markra/compare/v1.2.3...v1.2.4) (2026-07-08)

### Bug Fixes

* **app:** show full selection without selection helpers ([#497](https://github.com/markrahq/markra/issues/497)) ([962f4f3](https://github.com/markrahq/markra/commit/962f4f30d0f62c98658351d44de824dfc932e76d))

## [1.2.3](https://github.com/markrahq/markra/compare/v1.2.2...v1.2.3) (2026-07-08)

### Features

* **diagnostics:** add robust desktop logging ([#496](https://github.com/markrahq/markra/issues/496)) ([69f434d](https://github.com/markrahq/markra/commit/69f434d2ab0ef52d857a4d064aff9d3dd86b3e17))

## [1.2.2](https://github.com/markrahq/markra/compare/v1.2.1...v1.2.2) (2026-07-07)

### Bug Fixes

* **desktop:** avoid stale drag drop listener errors ([#493](https://github.com/markrahq/markra/issues/493)) ([01506d2](https://github.com/markrahq/markra/commit/01506d2ab33ec54513543b8620b2ec69f52c21ff)), closes [#485](https://github.com/markrahq/markra/issues/485)
* **editor:** preserve identifier underscores in markdown source ([#491](https://github.com/markrahq/markra/issues/491)) ([b327edd](https://github.com/markrahq/markra/commit/b327edd6a20bb028728f1a7eb84296c77dac519c))
* **editor:** synthesize live markdown italic style ([#494](https://github.com/markrahq/markra/issues/494)) ([f059190](https://github.com/markrahq/markra/commit/f059190ede79d7bf31b496bc3ced4beab1761039))

## [1.2.1](https://github.com/markrahq/markra/compare/v1.2.0...v1.2.1) (2026-07-07)

### Features

* **app:** prompt before installing updates ([#490](https://github.com/markrahq/markra/issues/490)) ([1b17fe4](https://github.com/markrahq/markra/commit/1b17fe4b18f10f74c1d9135fafffda127e987248))

### Bug Fixes

* **app:** avoid duplicate Windows selection highlights ([#489](https://github.com/markrahq/markra/issues/489)) ([073f0b4](https://github.com/markrahq/markra/commit/073f0b483f85ec1c0406f3ceed304b6b1c65f943))
* **app:** keep full selections visibly highlighted ([#488](https://github.com/markrahq/markra/issues/488)) ([ab0200f](https://github.com/markrahq/markra/commit/ab0200f8a633113da1ff6c99ce2733e9d9628d26))
* **app:** keep selection toolbar inside viewport ([#486](https://github.com/markrahq/markra/issues/486)) ([de9508c](https://github.com/markrahq/markra/commit/de9508cc139d6b530880a46f973147fff1134914))

## [1.2.0](https://github.com/markrahq/markra/compare/v1.1.3...v1.2.0) (2026-07-07)

### Features

* **app:** add runtime diagnostics logging ([#483](https://github.com/markrahq/markra/issues/483)) ([a504fcb](https://github.com/markrahq/markra/commit/a504fcb329e035fc6eab3fc6f993b7e8b3da76e4))

### Bug Fixes

* **app:** unclip Windows view mode menu ([#484](https://github.com/markrahq/markra/issues/484)) ([b8aba99](https://github.com/markrahq/markra/commit/b8aba99b9abf383b21a7ed5771210865dd6efbc4))

## [1.1.3](https://github.com/markrahq/markra/compare/v1.1.2...v1.1.3) (2026-07-06)

### Bug Fixes

* **app:** keep first folder load alive after file root ([#482](https://github.com/markrahq/markra/issues/482)) ([549b55c](https://github.com/markrahq/markra/commit/549b55c26ab01ee0159140e998495e7cd644d65b)), closes [#478](https://github.com/markrahq/markra/issues/478)
* **desktop:** guard stale Tauri event cleanup ([#480](https://github.com/markrahq/markra/issues/480)) ([9ffcb50](https://github.com/markrahq/markra/commit/9ffcb50bdf1b67d0681f6063da3abd40658d8865))
* **editor:** keep hr markers literal in task items ([#481](https://github.com/markrahq/markra/issues/481)) ([97c8e77](https://github.com/markrahq/markra/commit/97c8e774faca59c6aa0e5f1a5fc533ac480f096b)), closes [#479](https://github.com/markrahq/markra/issues/479)

## [1.1.2](https://github.com/markrahq/markra/compare/v1.1.1...v1.1.2) (2026-07-05)

### Bug Fixes

* **editor:** preserve live markdown source serialization ([#475](https://github.com/markrahq/markra/issues/475)) ([2c44e75](https://github.com/markrahq/markra/commit/2c44e7577915b2fb7aaa06d02f19565d0f2249a3))

## [1.1.1](https://github.com/markrahq/markra/compare/v1.1.0...v1.1.1) (2026-07-05)

### Features

* **app:** add error diagnostics issue reporting ([#473](https://github.com/markrahq/markra/issues/473)) ([3f7d653](https://github.com/markrahq/markra/commit/3f7d6534892f031ba0f12717687ca4439a8b8e65))

### Bug Fixes

* **app:** reduce long markdown editor jank ([#474](https://github.com/markrahq/markra/issues/474)) ([990c9b4](https://github.com/markrahq/markra/commit/990c9b47e2e5994e14217c5fe7d81eeb3ee4ef1d))

## [1.1.0](https://github.com/markrahq/markra/compare/v1.0.3...v1.1.0) (2026-07-04)

### Features

* **app:** add configurable pure view mode ([#471](https://github.com/markrahq/markra/issues/471)) ([0b6bc00](https://github.com/markrahq/markra/commit/0b6bc00a866fb47a54676c6c53f9ffda0e36711b))
* **editor:** show image upload placeholders ([3e38b6f](https://github.com/markrahq/markra/commit/3e38b6f966eace87ad93670281b1d8986fec90cd)), closes [#464](https://github.com/markrahq/markra/issues/464)

### Bug Fixes

* **storage:** repair remote image uploads ([#472](https://github.com/markrahq/markra/issues/472)) ([5655f17](https://github.com/markrahq/markra/commit/5655f1760990d6c6f7374834d4e0eb38c64bb9b2))

## [1.0.3](https://github.com/markrahq/markra/compare/v1.0.2...v1.0.3) (2026-07-03)

### Bug Fixes

* **app:** preserve file tree on refresh failure ([#468](https://github.com/markrahq/markra/issues/468)) ([b5169c8](https://github.com/markrahq/markra/commit/b5169c83f3df140b8820a6ec5a31653e82536a8f))
* **app:** preserve untitled drafts on update restart ([#460](https://github.com/markrahq/markra/issues/460)) ([62f5c8a](https://github.com/markrahq/markra/commit/62f5c8a32730056db5bc04e646c46b4172bd63a8)), closes [#459](https://github.com/markrahq/markra/issues/459)
* **desktop:** restore editor tabs on reopen ([#469](https://github.com/markrahq/markra/issues/469)) ([b8c58fd](https://github.com/markrahq/markra/commit/b8c58fda964354aa02ef27256cf6f6a34d9ec0ae))
* **editor:** copy table cell text as plain text ([#461](https://github.com/markrahq/markra/issues/461)) ([e6f1bad](https://github.com/markrahq/markra/commit/e6f1badd7cbaac01279be9e616d1758c3b2fd738))
* **editor:** preserve markdown line breaks ([#467](https://github.com/markrahq/markra/issues/467)) ([7c2697e](https://github.com/markrahq/markra/commit/7c2697e01efc7919e7f1026b571c0957c0ad136c))

## [1.0.2](https://github.com/markrahq/markra/compare/v1.0.1...v1.0.2) (2026-07-03)

### Bug Fixes

* **app:** preserve agent and disk edits in editor flows ([#454](https://github.com/markrahq/markra/issues/454)) ([3c177be](https://github.com/markrahq/markra/commit/3c177beeb4ac386891322aee93b72bd009842d05))
* **editor:** render pasted markdown source as rich content ([#457](https://github.com/markrahq/markra/issues/457)) ([fa6cbca](https://github.com/markrahq/markra/commit/fa6cbcafc2c7410ab28b684ba9761612fef17db5))

### Performance Improvements

* **app:** coalesce native watcher refreshes ([#455](https://github.com/markrahq/markra/issues/455)) ([2d67e8b](https://github.com/markrahq/markra/commit/2d67e8b1f6420d2deb4a566c22bd542537a62881))
* **app:** reduce file tree loading jank ([#456](https://github.com/markrahq/markra/issues/456)) ([5e7f848](https://github.com/markrahq/markra/commit/5e7f848c823972a57fd93129a0a431d1639bbb60))

## [1.0.1](https://github.com/markrahq/markra/compare/v1.0.0...v1.0.1) (2026-07-02)

### Bug Fixes

* **desktop:** stabilize settings startup window reveal ([#443](https://github.com/markrahq/markra/issues/443)) ([8f9d8e6](https://github.com/markrahq/markra/commit/8f9d8e6c092877d462d403ebf78d42769af4909a))
* **editor:** preserve spreadsheet table paste data ([#452](https://github.com/markrahq/markra/issues/452)) ([eb298f5](https://github.com/markrahq/markra/commit/eb298f5a9fde87758ddab8ef2de1d39cf75774db))
* **editor:** render formatted soft line breaks ([#451](https://github.com/markrahq/markra/issues/451)) ([c251a1d](https://github.com/markrahq/markra/commit/c251a1d4ee5732fbbd9cce85977fdfaf12273bcd))
* **editor:** render raw HTML badge rows inline ([#446](https://github.com/markrahq/markra/issues/446)) ([1c32be4](https://github.com/markrahq/markra/commit/1c32be4110b41e050dc3eb5e3600d52a1fd8eb04))

### Performance Improvements

* **app:** smooth file tree sidebar opening ([#448](https://github.com/markrahq/markra/issues/448)) ([2464dd6](https://github.com/markrahq/markra/commit/2464dd6833190fd0c52dbc92ee08c2c3193662ae))

## [1.0.0](https://github.com/markrahq/markra/compare/v0.17.1...v1.0.0) (2026-07-01)

## [1.0.0-rc.0](https://github.com/markrahq/markra/compare/v0.17.1...v1.0.0-rc.0) (2026-07-01)

## [0.17.1](https://github.com/markrahq/markra/compare/v0.17.0...v0.17.1) (2026-07-01)

### Bug Fixes

* **app:** keep split source pane synced ([#441](https://github.com/markrahq/markra/issues/441)) ([7b4af11](https://github.com/markrahq/markra/commit/7b4af11898de85260cec82be79092d36c06ec0a9)), closes [#440](https://github.com/markrahq/markra/issues/440)

## [0.17.0](https://github.com/markrahq/markra/compare/v0.16.4...v0.17.0) (2026-06-30)

### Features

* **acp:** add Codex agent support ([#433](https://github.com/markrahq/markra/issues/433)) ([353b8c0](https://github.com/markrahq/markra/commit/353b8c04d9509f1e2aefeceeed75ecbc60169740))

### Bug Fixes

* **app:** preserve externally deleted document tabs ([#439](https://github.com/markrahq/markra/issues/439)) ([8a99e2c](https://github.com/markrahq/markra/commit/8a99e2c89b52b76465f2fa2360fe896ecfa8d54c))
* **editor:** hide raw HTML wrapper boundaries ([#438](https://github.com/markrahq/markra/issues/438)) ([d0f5a5f](https://github.com/markrahq/markra/commit/d0f5a5f99093466403ebee0424ebe70b5d0c55ce))

## [0.16.4](https://github.com/markrahq/markra/compare/v0.16.3...v0.16.4) (2026-06-29)

### Bug Fixes

* **app:** keep equivalent visual saves clean ([#429](https://github.com/markrahq/markra/issues/429)) ([311d81b](https://github.com/markrahq/markra/commit/311d81b8b36c11eedee3e36e36eedda4081c64a2))
* **app:** refresh open document panes from disk ([#437](https://github.com/markrahq/markra/issues/437)) ([28f67cc](https://github.com/markrahq/markra/commit/28f67cce8f58819d5bce4e7a71176585b769ec63)), closes [#430](https://github.com/markrahq/markra/issues/430)
* **editor:** align GitHub raw HTML heading layout ([#436](https://github.com/markrahq/markra/issues/436)) ([95f55d7](https://github.com/markrahq/markra/commit/95f55d734be5fb20b4e7f6f573d7e41e25f1914d))
* **editor:** improve GitHub-style Markdown rendering ([#434](https://github.com/markrahq/markra/issues/434)) ([fa98b88](https://github.com/markrahq/markra/commit/fa98b8835fe46f8467cb9f05bbc949ef59278992))
* **editor:** render Mermaid HTML label breaks ([#435](https://github.com/markrahq/markra/issues/435)) ([1df0172](https://github.com/markrahq/markra/commit/1df0172f5cb3d2c0f857b7d551788dedf04624aa))

## [0.16.3](https://github.com/markrahq/markra/compare/v0.16.2...v0.16.3) (2026-06-27)

### Bug Fixes

* **editor:** stabilize formatted text edge selection ([#427](https://github.com/markrahq/markra/issues/427)) ([756f72c](https://github.com/markrahq/markra/commit/756f72c9f0afd3e1376058c1156673dccff2f76f))
* **export:** render table cell br tags in exports ([#428](https://github.com/markrahq/markra/issues/428)) ([c2e9ba1](https://github.com/markrahq/markra/commit/c2e9ba156864b73c148b146de84bfee1111863dd))

## [0.16.2](https://github.com/markrahq/markra/compare/v0.16.1...v0.16.2) (2026-06-26)

### Bug Fixes

* **app:** ignore empty headings in outline jumps ([#423](https://github.com/markrahq/markra/issues/423)) ([cbd007e](https://github.com/markrahq/markra/commit/cbd007eb3daecb649cd733bede76a9d238eb5cf2))
* **app:** keep file tree resize handle off scrollbar ([#422](https://github.com/markrahq/markra/issues/422)) ([e4e4179](https://github.com/markrahq/markra/commit/e4e41790393704228092f9473aadfedc6fee7680))

## [0.16.1](https://github.com/markrahq/markra/compare/v0.16.0...v0.16.1) (2026-06-25)

### Features

* **editor:** default tables to auto column width ([#418](https://github.com/markrahq/markra/issues/418)) ([e26d0ed](https://github.com/markrahq/markra/commit/e26d0ed35cbe91f6ecde59924ac418bd8433fd66)), closes [#412](https://github.com/markrahq/markra/issues/412)
* **ui:** add themed tooltip component ([#411](https://github.com/markrahq/markra/issues/411)) ([e002b23](https://github.com/markrahq/markra/commit/e002b234a53d3ace2b7cea95a39859c56eeb88fa))

### Bug Fixes

* **app:** improve editor resize behavior ([#414](https://github.com/markrahq/markra/issues/414)) ([794be68](https://github.com/markrahq/markra/commit/794be683e821b12ff1a7c413e4aca5542cbabb67))
* **desktop:** hide Windows verbatim path prefixes ([#410](https://github.com/markrahq/markra/issues/410)) ([f5f96b7](https://github.com/markrahq/markra/commit/f5f96b711c9617f8fc81375357b8f7f43b591a29))
* **editor:** add table cell soft line breaks ([#416](https://github.com/markrahq/markra/issues/416)) ([a7d62ff](https://github.com/markrahq/markra/commit/a7d62ff24d5df71d5554607e32ffd47217fc2346)), closes [#413](https://github.com/markrahq/markra/issues/413)
* **editor:** copy tables as markdown text ([#417](https://github.com/markrahq/markra/issues/417)) ([2b84b13](https://github.com/markrahq/markra/commit/2b84b13db0078767409cdb8b1295807b1f5cb3e0)), closes [#415](https://github.com/markrahq/markra/issues/415)
* **editor:** improve caret behavior around inline marks ([#409](https://github.com/markrahq/markra/issues/409)) ([a0f1e48](https://github.com/markrahq/markra/commit/a0f1e48c25369ad238930415fa109038ed6b6749))

## [0.16.0](https://github.com/markrahq/markra/compare/v0.15.1...v0.16.0) (2026-06-24)

### Features

* **ai:** add workspace change actions ([#400](https://github.com/markrahq/markra/issues/400)) ([ff72849](https://github.com/markrahq/markra/commit/ff72849057f842f3164cf1f0f6a8d8602490204b))
* **app:** support pasted file attachments ([#403](https://github.com/markrahq/markra/issues/403)) ([3f7a337](https://github.com/markrahq/markra/commit/3f7a337f49e99fa951b58b82a6322d4c2798b626))
* **editor:** add Mermaid diagram zoom controls ([#405](https://github.com/markrahq/markra/issues/405)) ([da3e8ea](https://github.com/markrahq/markra/commit/da3e8ea49ce6e6311f323a4a8d22b9a305840f9e))
* **editor:** add table column width mode ([#402](https://github.com/markrahq/markra/issues/402)) ([d00a4ba](https://github.com/markrahq/markra/commit/d00a4ba66c8f0c0feaff0f956158a555daac82f1))

### Performance Improvements

* **app:** optimize workspace file loading ([#407](https://github.com/markrahq/markra/issues/407)) ([a4d0e3a](https://github.com/markrahq/markra/commit/a4d0e3a48bebdf63bbb6dffef67aaef083bf4704))

## [0.15.1](https://github.com/markrahq/markra/compare/v0.15.0...v0.15.1) (2026-06-24)

### Bug Fixes

* **markdown:** preserve math source escapes ([#399](https://github.com/markrahq/markra/issues/399)) ([856d1bc](https://github.com/markrahq/markra/commit/856d1bc37b549f66d72a148599f29b5ddcacb64d))
* **markdown:** resolve pasted images from Windows paths ([#398](https://github.com/markrahq/markra/issues/398)) ([bfa216a](https://github.com/markrahq/markra/commit/bfa216a7a8cf28f5d80632410b01b26e788af0a0))

## [0.15.0](https://github.com/markrahq/markra/compare/v0.14.0...v0.15.0) (2026-06-24)

### Features

* **app:** add document link insights ([#391](https://github.com/markrahq/markra/issues/391)) ([0ee6d14](https://github.com/markrahq/markra/commit/0ee6d14700d700e307edeafa944a7d0e54b665a3))
* **settings:** add config import and export ([#390](https://github.com/markrahq/markra/issues/390)) ([0b2769a](https://github.com/markrahq/markra/commit/0b2769ae90c1aee3d0043a808507e4d413e80a0f))

### Bug Fixes

* **app:** keep split resizer line below tabs ([#393](https://github.com/markrahq/markra/issues/393)) ([2feeb5a](https://github.com/markrahq/markra/commit/2feeb5aa0807a83e11a63a7d61c617f5895cdea3))
* **app:** repair file tree input context menu edit actions ([#395](https://github.com/markrahq/markra/issues/395)) ([eb957ba](https://github.com/markrahq/markra/commit/eb957ba98c74c0607522173ec64fc39b916b1536))
* **spellcheck:** ignore identifier-style words ([#392](https://github.com/markrahq/markra/issues/392)) ([4f5247b](https://github.com/markrahq/markra/commit/4f5247baab07cbfe873d6ba0883812ee2469b827))

## [0.14.0](https://github.com/markrahq/markra/compare/v0.13.3...v0.14.0) (2026-06-23)

### Features

* **spellcheck:** add custom spellcheck dictionaries ([#384](https://github.com/markrahq/markra/issues/384)) ([f8b40b9](https://github.com/markrahq/markra/commit/f8b40b9161224f59814c0c38b3c3fa040516f0d8))
* **spellcheck:** make suggestion shortcut configurable ([#388](https://github.com/markrahq/markra/issues/388)) ([4b7b1e8](https://github.com/markrahq/markra/commit/4b7b1e840e0794ae2da42c9a5e996e3fa125883f))

### Bug Fixes

* **app:** collapse editor view mode controls ([#387](https://github.com/markrahq/markra/issues/387)) ([73182a7](https://github.com/markrahq/markra/commit/73182a704347ca2712279c2b825d6c661281e152))
* **app:** expand recent folders header click target ([#389](https://github.com/markrahq/markra/issues/389)) ([e5a6752](https://github.com/markrahq/markra/commit/e5a6752ad467113180d00853e4ba19136a3c1147))

## [0.13.2](https://github.com/murongg/markra/compare/v0.13.1...v0.13.2) (2026-06-22)

### Features

* **app:** add file tree multi-selection ([#371](https://github.com/murongg/markra/issues/371)) ([92b1850](https://github.com/murongg/markra/commit/92b18502743324b29d5103e701ff959bd5edcd8f)), closes [#364](https://github.com/murongg/markra/issues/364)
* **app:** add local image import workflows ([#375](https://github.com/murongg/markra/issues/375)) ([2f3e79d](https://github.com/murongg/markra/commit/2f3e79d8e68403773f5ee84d293430ac4d29ed34))

### Bug Fixes

* **app:** swap conflicting keyboard shortcuts ([#376](https://github.com/murongg/markra/issues/376)) ([9da2746](https://github.com/murongg/markra/commit/9da27462179b04100c77a90b356fcbee57a10ba7))
* **editor:** restore horizontal rule selection ([#374](https://github.com/murongg/markra/issues/374)) ([5477360](https://github.com/murongg/markra/commit/547736024dca93110da2e29dbb68efa3ecc2d147))

## [0.13.1](https://github.com/murongg/markra/compare/v0.13.0...v0.13.1) (2026-06-21)

### Bug Fixes

* **app:** ignore stale visual editor state after saves ([#367](https://github.com/murongg/markra/issues/367)) ([2859509](https://github.com/murongg/markra/commit/2859509669614979f480a3f67b521d79f9024e7b))
* **app:** restore tabs from current workspace state ([#370](https://github.com/murongg/markra/issues/370)) ([96d33d1](https://github.com/murongg/markra/commit/96d33d1c7f3bb3be134c680dfba7f15d4d53aca6))
* **editor:** correct split pane tabs and file reveal ([#362](https://github.com/murongg/markra/issues/362)) ([1eb96d4](https://github.com/murongg/markra/commit/1eb96d4bb43e963dbb7628bb74909516b124cf07))
* **editor:** stabilize image block interactions ([#369](https://github.com/murongg/markra/issues/369)) ([5121ca9](https://github.com/murongg/markra/commit/5121ca96902f268ebe72e3d5ec1eca5b030bb9a5))
* improve linux window controls ([#368](https://github.com/murongg/markra/issues/368)) ([ede9ac0](https://github.com/murongg/markra/commit/ede9ac03262b97bb0eb94cdafabdaefef5c50095))

## [0.13.0](https://github.com/murongg/markra/compare/v0.12.8...v0.13.0) (2026-06-20)

### Features

* **app:** add automatic Markdown saves ([#357](https://github.com/murongg/markra/issues/357)) ([17dd2eb](https://github.com/murongg/markra/commit/17dd2ebb0c1031a4e175843087971fbcde353fb6)), closes [#356](https://github.com/murongg/markra/issues/356)
* **app:** improve side-by-side document tabs ([#359](https://github.com/murongg/markra/issues/359)) ([eaf7b2c](https://github.com/murongg/markra/commit/eaf7b2ceb63ffe94e693ec7e7525a02b2c67c0a0))
* **app:** reveal active file in file tree ([#358](https://github.com/murongg/markra/issues/358)) ([bfc0aab](https://github.com/murongg/markra/commit/bfc0aabe48a105127dbf46851dcb1980a8df2ffb))

### Bug Fixes

* **editor:** ignore horizontal rule surrounding clicks ([#354](https://github.com/murongg/markra/issues/354)) ([ebfc6ad](https://github.com/murongg/markra/commit/ebfc6ad1a6fa46974d912696ef68d6d9930b4483))

## [0.12.8](https://github.com/murongg/markra/compare/v0.12.7...v0.12.8) (2026-06-19)

### Bug Fixes

* **app:** preserve undo history after save ([#352](https://github.com/murongg/markra/issues/352)) ([aa6a57b](https://github.com/murongg/markra/commit/aa6a57b1cf9946ea84cd4bfb4aa2b5570b5c7195))
* **app:** prevent compact text clipping ([#353](https://github.com/murongg/markra/issues/353)) ([37aa6c8](https://github.com/murongg/markra/commit/37aa6c80f3443fe0731e8e304cf3b8d9dc38fed0))
* **editor:** ignore math delimiters in inline code ([#351](https://github.com/murongg/markra/issues/351)) ([cd62408](https://github.com/murongg/markra/commit/cd624081b56f08064672a4f6de3ff26ac3dd29a0))

## [0.12.7](https://github.com/murongg/markra/compare/v0.12.6...v0.12.7) (2026-06-19)

### Features

* **app:** remember file tree sort by workspace ([#346](https://github.com/murongg/markra/issues/346)) ([6f7f1e1](https://github.com/murongg/markra/commit/6f7f1e198610daafef4f6bb5868666f034255099)), closes [#299](https://github.com/murongg/markra/issues/299)
* **app:** show selected word count in status ([#344](https://github.com/murongg/markra/issues/344)) ([48b6414](https://github.com/murongg/markra/commit/48b6414b161088312edaab0d9534ec8444e7ffc2)), closes [#340](https://github.com/murongg/markra/issues/340)

### Bug Fixes

* **app:** polish Windows titlebar borders ([#345](https://github.com/murongg/markra/issues/345)) ([bfbbd09](https://github.com/murongg/markra/commit/bfbbd09de2a9558b6cb54e7fc67a64742720f6da))
* **app:** restore persisted settings state ([#348](https://github.com/murongg/markra/issues/348)) ([13d5cbb](https://github.com/murongg/markra/commit/13d5cbbd3381f0bb161e6c712f1fd6a2a901a675))
* **desktop:** add macOS 27 WebKit scroll workaround ([#343](https://github.com/murongg/markra/issues/343)) ([07fc409](https://github.com/murongg/markra/commit/07fc40952c8eee92df8f410cd2fdc99ba6bfb46d))
* **desktop:** restore Windows titlebar double-click toggle ([#342](https://github.com/murongg/markra/issues/342)) ([27e6433](https://github.com/murongg/markra/commit/27e6433fe34d68699c6cfc4dc7658bc91c33ec11))
* **editor:** reduce horizontal rule click dead zone ([#341](https://github.com/murongg/markra/issues/341)) ([a28f59e](https://github.com/murongg/markra/commit/a28f59e98a85bb921957376bc0f6f1ec37bd9b09))

## [0.12.6](https://github.com/murongg/markra/compare/v0.12.5...v0.12.6) (2026-06-19)

### Features

* **app:** remember recent folder section state ([#336](https://github.com/murongg/markra/issues/336)) ([8f82c6e](https://github.com/murongg/markra/commit/8f82c6e6615712ea4fffbc7b0658f5ffc78627c3))

### Bug Fixes

* **app:** clarify duplicate recent folders ([#335](https://github.com/murongg/markra/issues/335)) ([75b1e3c](https://github.com/murongg/markra/commit/75b1e3cff6f30682d5813845caf953fb7f096f0f))
* **app:** sync sidebar collapse animation ([#339](https://github.com/murongg/markra/issues/339)) ([ada2ab9](https://github.com/murongg/markra/commit/ada2ab98b1bdcf2b931a1fc5bccdfec055ef8a1b))

## [0.12.5](https://github.com/murongg/markra/compare/v0.12.4...v0.12.5) (2026-06-18)

### Features

* **app:** add containing folder action ([#333](https://github.com/murongg/markra/issues/333)) ([ad63aac](https://github.com/murongg/markra/commit/ad63aac5c220bf2712ce1fc4e019568b9edf7d4d))

### Bug Fixes

* **app:** restore file tree input editing commands ([#329](https://github.com/murongg/markra/issues/329)) ([46bfbd8](https://github.com/murongg/markra/commit/46bfbd8dccad46727b4ebc853df3c446578106bd))
* **app:** restore visual editor after hidden tab opens ([#332](https://github.com/murongg/markra/issues/332)) ([fd64f1f](https://github.com/murongg/markra/commit/fd64f1f3b45a6340e3f7530e6814a6826b05c533)), closes [#324](https://github.com/murongg/markra/issues/324)

## [0.12.4](https://github.com/murongg/markra/compare/v0.12.3...v0.12.4) (2026-06-18)

### Features

* **editor:** add system font selection ([#328](https://github.com/murongg/markra/issues/328)) ([acad7ea](https://github.com/murongg/markra/commit/acad7ea3d5814247f5db742340c969c274f07629))

### Bug Fixes

* **editor:** ignore horizontal rule margin clicks ([#327](https://github.com/murongg/markra/issues/327)) ([51ae2ff](https://github.com/murongg/markra/commit/51ae2ff52ad58eefdefadbc307957b74f4bbfc31))

## [0.12.3](https://github.com/murongg/markra/compare/v0.12.2...v0.12.3) (2026-06-18)

### Features

* **editor:** add paragraph option to heading controls ([#322](https://github.com/murongg/markra/issues/322)) ([e7d6400](https://github.com/murongg/markra/commit/e7d6400b43b0c94e263c5b8a062991b51a21cda8)), closes [#284](https://github.com/murongg/markra/issues/284)

### Bug Fixes

* **desktop:** isolate editor window state ([#325](https://github.com/murongg/markra/issues/325)) ([2d235c9](https://github.com/murongg/markra/commit/2d235c9ab7fb201f2ed37031b1417e2984619dad))
* **markdown:** preserve leading marker prefixes in heading outline ([#315](https://github.com/murongg/markra/issues/315)) ([#316](https://github.com/murongg/markra/issues/316)) ([cdc38cd](https://github.com/murongg/markra/commit/cdc38cdb893d58cff394af1311fb70761e0d9104))

## [0.12.2](https://github.com/murongg/markra/compare/v0.12.0...v0.12.2) (2026-06-17)

### Features

* **app:** split appearance mode and theme palettes ([#319](https://github.com/murongg/markra/issues/319)) ([cc078f8](https://github.com/murongg/markra/commit/cc078f8adbace1f4590673536fdbc940c9b564c9)), closes [#314](https://github.com/murongg/markra/issues/314)

### Bug Fixes

* **app:** prevent stale save prompts after visual saves ([#312](https://github.com/murongg/markra/issues/312)) ([60eee57](https://github.com/murongg/markra/commit/60eee5725824c735dc4cfc16da3717dc2f3aa222))
* **app:** reset settings scroll on category changes ([#317](https://github.com/murongg/markra/issues/317)) ([da2bbcb](https://github.com/murongg/markra/commit/da2bbcb4aafcf7c63220a7118bbd24914d560a94))

## [0.12.0](https://github.com/murongg/markra/compare/v0.11.12...v0.12.0) (2026-06-17)

### Features

* **desktop:** add Windows self-drawn chrome ([#310](https://github.com/murongg/markra/issues/310)) ([5c9b821](https://github.com/murongg/markra/commit/5c9b821ba3497a9290a27ef4a1484e5b734fca8e))

## [0.11.12](https://github.com/murongg/markra/compare/v0.11.11...v0.11.12) (2026-06-17)

### Features

* **desktop:** add markra shell command installer ([#309](https://github.com/murongg/markra/issues/309)) ([722ad87](https://github.com/murongg/markra/commit/722ad8790420479f52535b8de12b2bcd13b6adc6)), closes [#291](https://github.com/murongg/markra/issues/291)

### Bug Fixes

* **editor:** hide pane-level horizontal scrollbars ([#307](https://github.com/murongg/markra/issues/307)) ([398b775](https://github.com/murongg/markra/commit/398b7752549037d91ab4c71b2caa549a663b606c))

## [0.11.11](https://github.com/murongg/markra/compare/v0.11.10...v0.11.11) (2026-06-16)

### Bug Fixes

* **editor:** avoid highlights across inline code ([#305](https://github.com/murongg/markra/issues/305)) ([6231c26](https://github.com/murongg/markra/commit/6231c267ec84a3d8f530e5d96fb1aeac82a7137e)), closes [#303](https://github.com/murongg/markra/issues/303)
* **editor:** prevent blank clicks from jumping to document end ([#304](https://github.com/murongg/markra/issues/304)) ([bcb9d65](https://github.com/murongg/markra/commit/bcb9d6553015be6c114ccd21ddb84b0a76825384)), closes [#294](https://github.com/murongg/markra/issues/294)

## [0.11.10](https://github.com/murongg/markra/compare/v0.11.9...v0.11.10) (2026-06-16)

### Bug Fixes

* **desktop:** restore Windows context menu paste ([#302](https://github.com/murongg/markra/issues/302)) ([93a8b16](https://github.com/murongg/markra/commit/93a8b16dc63553e13315a3c8fb42a60101d80a6a)), closes [#300](https://github.com/murongg/markra/issues/300)

## [0.11.9](https://github.com/murongg/markra/compare/v0.11.8...v0.11.9) (2026-06-15)

### Bug Fixes

* **app:** ignore stale visual editor changes after save ([#297](https://github.com/murongg/markra/issues/297)) ([a15640d](https://github.com/murongg/markra/commit/a15640d71b061baf75c2a264224c028344b3c89e)), closes [#293](https://github.com/murongg/markra/issues/293)
* **desktop:** reveal startup window after UI is ready ([#298](https://github.com/murongg/markra/issues/298)) ([39b9a00](https://github.com/murongg/markra/commit/39b9a00c69e2fe5205adf26ccfc7ba6b2ebf79d8))

## [0.11.8](https://github.com/murongg/markra/compare/v0.11.7...v0.11.8) (2026-06-15)

### Features

* **app:** improve editor source and outline behavior ([#296](https://github.com/murongg/markra/issues/296)) ([7b78143](https://github.com/murongg/markra/commit/7b78143fd7fa13108a9be1a2fe6dcfd342e1473a))

### Bug Fixes

* **outline:** render formatted heading titles ([#295](https://github.com/murongg/markra/issues/295)) ([78065f9](https://github.com/murongg/markra/commit/78065f91b62bf9d862d5d90f09d95062dda09674)), closes [#285](https://github.com/murongg/markra/issues/285)

## [0.11.7](https://github.com/murongg/markra/compare/v0.11.5...v0.11.7) (2026-06-15)

### Features

* **desktop:** route OS-opened Markdown files to tabs ([#286](https://github.com/murongg/markra/issues/286)) ([ebb252e](https://github.com/murongg/markra/commit/ebb252efa07397619b9395bf5f5396a9de5bc53f)), closes [#282](https://github.com/murongg/markra/issues/282)

### Bug Fixes

* **app:** commit file tree rename on outside click ([#289](https://github.com/murongg/markra/issues/289)) ([832afaa](https://github.com/murongg/markra/commit/832afaa9e33c5f05aa62479ca1fefd6d36c850bc)), closes [#275](https://github.com/murongg/markra/issues/275)
* **app:** reuse Windows file tree tabs by path equivalence ([#290](https://github.com/murongg/markra/issues/290)) ([6d437fb](https://github.com/murongg/markra/commit/6d437fb1ebfcb9fe4dff1cb298761bab4f016171)), closes [#262](https://github.com/murongg/markra/issues/262)
* **editor:** create trailing paragraphs after body and math ([#292](https://github.com/murongg/markra/issues/292)) ([1dd8168](https://github.com/murongg/markra/commit/1dd8168081ac2d58f516307fa068df371c9dd814)), closes [#283](https://github.com/murongg/markra/issues/283)
* **sync:** default remote folder to markra ([#288](https://github.com/murongg/markra/issues/288)) ([69e858f](https://github.com/murongg/markra/commit/69e858f63569a2d9cbbfe80a1b1d4920220519d0))

## [0.11.5](https://github.com/murongg/markra/compare/v0.11.4...v0.11.5) (2026-06-15)

## [0.11.4](https://github.com/murongg/markra/compare/v0.11.3...v0.11.4) (2026-06-14)

### Bug Fixes

* **editor:** indent adjacent mixed-marker list items ([#277](https://github.com/murongg/markra/issues/277)) ([488ed79](https://github.com/murongg/markra/commit/488ed79da23e5cd21ca1381b9917e0519e2d9d29)), closes [#261](https://github.com/murongg/markra/issues/261)

## [0.11.3](https://github.com/murongg/markra/compare/v0.11.1...v0.11.3) (2026-06-14)

### Bug Fixes

* **desktop:** avoid redundant native menu refreshes ([b67a56b](https://github.com/murongg/markra/commit/b67a56be6634a88c1f8a21518535ab28513a27ab)), closes [#257](https://github.com/murongg/markra/issues/257)
* **desktop:** repair fullscreen window controls ([#271](https://github.com/murongg/markra/issues/271)) ([5ad40a1](https://github.com/murongg/markra/commit/5ad40a1606969be6634ebc05ce8dc1ca24a24c82)), closes [#258](https://github.com/murongg/markra/issues/258)
* **editor:** add trailing lines after terminal blocks ([#270](https://github.com/murongg/markra/issues/270)) ([976b896](https://github.com/murongg/markra/commit/976b896fc415f74405de336d5147d62c0d3f3a53))
* **editor:** stabilize source mode scroll and rules ([#272](https://github.com/murongg/markra/issues/272)) ([e04e5ba](https://github.com/murongg/markra/commit/e04e5ba601818ae35c5cf29dd62663ddc318c4a3))

## [0.11.1](https://github.com/murongg/markra/compare/v0.11.0...v0.11.1) (2026-06-14)

### Bug Fixes

* **editor:** allow right arrow past inline code delimiters ([#268](https://github.com/murongg/markra/issues/268)) ([66b8f0f](https://github.com/murongg/markra/commit/66b8f0f225d97ef7803f31fe35840dd1eca5f86c)), closes [#260](https://github.com/murongg/markra/issues/260)
* **editor:** sync link and format toolbar state ([#269](https://github.com/murongg/markra/issues/269)) ([2738746](https://github.com/murongg/markra/commit/2738746ee297174c08f932bf6c114a2d0729a03c)), closes [#259](https://github.com/murongg/markra/issues/259)

## [0.11.0](https://github.com/murongg/markra/compare/v0.10.2...v0.11.0) (2026-06-12)

### Features

* **app:** use CodeMirror for markdown source mode ([#256](https://github.com/murongg/markra/issues/256)) ([ba7d965](https://github.com/murongg/markra/commit/ba7d9658fddd94f18366213036baadd7d6d64995))

## [0.10.2](https://github.com/murongg/markra/compare/v0.10.1...v0.10.2) (2026-06-12)

### Bug Fixes

* **editor:** preserve escaped markdown literals ([#255](https://github.com/murongg/markra/issues/255)) ([9814aa4](https://github.com/murongg/markra/commit/9814aa41d430a0c3009a3d0489de8a3b775dad3f))

## [0.10.1](https://github.com/murongg/markra/compare/v0.10.0...v0.10.1) (2026-06-12)

### Features

* **editor:** add clear formatting toolbar action ([#253](https://github.com/murongg/markra/issues/253)) ([164f58f](https://github.com/murongg/markra/commit/164f58f26ddc2771b7dc054951e7fd5783ffdd43)), closes [#250](https://github.com/murongg/markra/issues/250)

## [0.10.0](https://github.com/murongg/markra/compare/v0.9.8...v0.10.0) (2026-06-12)

### Features

* **network:** add app proxy settings ([#251](https://github.com/murongg/markra/issues/251)) ([4d5cf2d](https://github.com/murongg/markra/commit/4d5cf2d9738d6d5f0ffb58b8b9f9d9ef922a23d6))

### Bug Fixes

* **editor:** stabilize quote and callout list editing ([#252](https://github.com/murongg/markra/issues/252)) ([30e269a](https://github.com/murongg/markra/commit/30e269aa1b432160237854213f947dbb4a206a9c)), closes [#224](https://github.com/murongg/markra/issues/224)

## [0.9.8](https://github.com/murongg/markra/compare/v0.9.7...v0.9.8) (2026-06-11)

### Bug Fixes

* **app:** keep collapsed file tree root on restore ([#249](https://github.com/murongg/markra/issues/249)) ([886a9cb](https://github.com/murongg/markra/commit/886a9cb93283a9bd25a1dac8339b5636b214c2fb))

## [0.9.7](https://github.com/murongg/markra/compare/v0.9.6...v0.9.7) (2026-06-11)

### Bug Fixes

* **editor:** stabilize quote list editing ([#248](https://github.com/murongg/markra/issues/248)) ([1a129a8](https://github.com/murongg/markra/commit/1a129a8838d87684789aab138b185ec495282e6c)), closes [#224](https://github.com/murongg/markra/issues/224)

## [0.9.6](https://github.com/murongg/markra/compare/v0.9.5...v0.9.6) (2026-06-11)

### Features

* **app:** support md5 image naming token ([#245](https://github.com/murongg/markra/issues/245)) ([7334fe1](https://github.com/murongg/markra/commit/7334fe17cff292190b34d34cb0936e48e2e78844)), closes [#236](https://github.com/murongg/markra/issues/236)
* **editor:** add code block line wrapping setting ([#246](https://github.com/murongg/markra/issues/246)) ([d766c7a](https://github.com/murongg/markra/commit/d766c7a65e24e0535da29558ba2d1817e1fbec96))

## [0.9.5](https://github.com/murongg/markra/compare/v0.9.4...v0.9.5) (2026-06-11)

### Bug Fixes

* **app:** stabilize untitled markdown saves ([#243](https://github.com/murongg/markra/issues/243)) ([48783eb](https://github.com/murongg/markra/commit/48783eb75d0448a9495acbe3d3d157e061189d83)), closes [#238](https://github.com/murongg/markra/issues/238)
* **editor:** stabilize callout list deletion ([#244](https://github.com/murongg/markra/issues/244)) ([e72af9c](https://github.com/murongg/markra/commit/e72af9c6a0a785f3f7d561b02dcb658b2a6777bc)), closes [#224](https://github.com/murongg/markra/issues/224)
* **editor:** support horizontal rule block dragging ([#241](https://github.com/murongg/markra/issues/241)) ([0c40012](https://github.com/murongg/markra/commit/0c40012a134c8e99a19e17b02661ceaf7ec7c764))

## [0.9.4](https://github.com/murongg/markra/compare/v0.9.3...v0.9.4) (2026-06-10)

### Bug Fixes

* **editor:** add trailing line after terminal blocks ([#233](https://github.com/murongg/markra/issues/233)) ([d114836](https://github.com/murongg/markra/commit/d114836b535adb00d548969cf8ed8ca2c2f66e15))
* **editor:** scope Shift+Tab list lifting ([#239](https://github.com/murongg/markra/issues/239)) ([2337a4d](https://github.com/murongg/markra/commit/2337a4d7fb162c34d32d736531293c1c04141db3)), closes [#224](https://github.com/murongg/markra/issues/224)
* **editor:** stabilize callout deletion and edit history ([#237](https://github.com/murongg/markra/issues/237)) ([e87a445](https://github.com/murongg/markra/commit/e87a4457d1c268fb58d4c06938cd1d58c1cb16b3)), closes [#224](https://github.com/murongg/markra/issues/224)

## [0.9.3](https://github.com/murongg/markra/compare/v0.9.2...v0.9.3) (2026-06-10)

### Bug Fixes

* **app:** distinguish nested unordered list markers ([#230](https://github.com/murongg/markra/issues/230)) ([2d1a2da](https://github.com/murongg/markra/commit/2d1a2dae949de5be8476f484af4166652b8747d2))

## [0.9.2](https://github.com/murongg/markra/compare/v0.9.1...v0.9.2) (2026-06-10)

### Bug Fixes

* **editor:** improve callout and table editing ([#228](https://github.com/murongg/markra/issues/228)) ([ca97b77](https://github.com/murongg/markra/commit/ca97b771735c4f68215d3c111fcefa1179839758))

## [0.9.1](https://github.com/murongg/markra/compare/v0.9.0...v0.9.1) (2026-06-09)

### Bug Fixes

* **editor:** stabilize callout enter handling ([#225](https://github.com/murongg/markra/issues/225)) ([5f847d4](https://github.com/murongg/markra/commit/5f847d45dfbebc7046bf341a635f9975307f5b6f))
* preserve scroll progress across editor modes ([#227](https://github.com/murongg/markra/issues/227)) ([d1ed2aa](https://github.com/murongg/markra/commit/d1ed2aacb47f63bf9da94e02f0ab12717560e44f)), closes [#226](https://github.com/murongg/markra/issues/226)

## [0.9.0](https://github.com/murongg/markra/compare/v0.8.1...v0.9.0) (2026-06-08)

### Features

* **backup:** add local folder backups ([#222](https://github.com/murongg/markra/issues/222)) ([3f0fcb3](https://github.com/murongg/markra/commit/3f0fcb3007e736979e6705ad855f4483aa8af223))
* **sync:** add WebDAV remote sync ([#223](https://github.com/murongg/markra/issues/223)) ([075e3a5](https://github.com/murongg/markra/commit/075e3a5563d18aed7ea6327af2759b08bef2149f))

## [0.8.1](https://github.com/murongg/markra/compare/v0.8.0...v0.8.1) (2026-06-06)

### Features

* **editor:** add all-folds shortcut ([#221](https://github.com/murongg/markra/issues/221)) ([243c3d1](https://github.com/murongg/markra/commit/243c3d16f2e3497e3eb70f6cb286aec89339c09f))

## [0.8.0](https://github.com/murongg/markra/compare/v0.7.6...v0.8.0) (2026-06-06)

### Features

* **app:** add quick open file picker ([#217](https://github.com/murongg/markra/issues/217)) ([3c5bf4a](https://github.com/murongg/markra/commit/3c5bf4a3c5b2b7ebd7fb4f6eb16ab5e427c1e3d1)), closes [#201](https://github.com/murongg/markra/issues/201)

## [0.7.6](https://github.com/murongg/markra/compare/v0.7.5...v0.7.6) (2026-06-05)

### Bug Fixes

* **app:** fix file tree context menu rename ([#216](https://github.com/murongg/markra/issues/216)) ([57f3ba9](https://github.com/murongg/markra/commit/57f3ba990c75365bbcec2f17bc0434aef384d204))

### Performance Improvements

* **app:** guard visual rendering for large markdown files ([#214](https://github.com/murongg/markra/issues/214)) ([41d854c](https://github.com/murongg/markra/commit/41d854cfe935639e03c516a6bca37ba6e9d3ac49))

## [0.7.5](https://github.com/murongg/markra/compare/v0.7.4...v0.7.5) (2026-06-05)

### Features

* **app:** add platform-native document replace shortcut ([#213](https://github.com/murongg/markra/issues/213)) ([2646ca9](https://github.com/murongg/markra/commit/2646ca9f5a69a3ac9fae8afa05a1ea6273e90c63))

## [0.7.4](https://github.com/murongg/markra/compare/v0.7.3...v0.7.4) (2026-06-05)

### Features

* **editor:** add Mermaid diagram zoom ([#206](https://github.com/murongg/markra/issues/206)) ([6ee04e0](https://github.com/murongg/markra/commit/6ee04e0b2145695cdffba3ec0f28c4d6063c1cc0))

### Bug Fixes

* **app:** keep floating menus visible and dismissible ([#212](https://github.com/murongg/markra/issues/212)) ([75fdca9](https://github.com/murongg/markra/commit/75fdca961101906770b7de9eb9e508a83f00aedc)), closes [#207](https://github.com/murongg/markra/issues/207)
* **app:** position context submenus within viewport ([#211](https://github.com/murongg/markra/issues/211)) ([6d803ac](https://github.com/murongg/markra/commit/6d803acc3492f81b55822def55f8fa66ca22a452))
* **desktop:** use supported Pandoc GFM reader ([#210](https://github.com/murongg/markra/issues/210)) ([fe8da29](https://github.com/murongg/markra/commit/fe8da29422591efad243f0769006b814e3d2657b)), closes [#209](https://github.com/murongg/markra/issues/209)

## [0.7.3](https://github.com/murongg/markra/compare/v0.7.2...v0.7.3) (2026-06-05)

### Performance Improvements

* **search:** optimize native workspace search ([#204](https://github.com/murongg/markra/issues/204)) ([0583d30](https://github.com/murongg/markra/commit/0583d309d15ee9af724f108a190c335ec53fdd01))

## [0.7.2](https://github.com/murongg/markra/compare/v0.7.1...v0.7.2) (2026-06-05)

### Features

* **search:** add workspace content search ([#199](https://github.com/murongg/markra/issues/199)) ([a72a00a](https://github.com/murongg/markra/commit/a72a00a0db7c677e6155a0242c8f1b1d001e085f)), closes [#194](https://github.com/murongg/markra/issues/194)

### Bug Fixes

* **titlebar:** keep Windows document tabs clickable ([#198](https://github.com/murongg/markra/issues/198)) ([5482f66](https://github.com/murongg/markra/commit/5482f66d0fe5cf6f0c011d8956f42092d9025964))

## [0.7.1](https://github.com/murongg/markra/compare/v0.6.10...v0.7.1) (2026-06-04)

### Features

* **editor:** add document history versions ([#192](https://github.com/murongg/markra/issues/192)) ([0a6bfdf](https://github.com/murongg/markra/commit/0a6bfdf6784dd88ed35f6d638e52af3964c6c299))
* **menu:** add recent file submenu ([#197](https://github.com/murongg/markra/issues/197)) ([34121a6](https://github.com/murongg/markra/commit/34121a697f54614c9c65bd1ccaad3f460ec378c9))
* **settings:** add sidebar tab layout ([#195](https://github.com/murongg/markra/issues/195)) ([ac7f65d](https://github.com/murongg/markra/commit/ac7f65d49e461af51d58f0518371df54d29ce741)), closes [#193](https://github.com/murongg/markra/issues/193)

## [0.6.10](https://github.com/murongg/markra/compare/v0.6.9...v0.6.10) (2026-06-04)

### Features

* **themes:** add GitHub Dark and One themes ([#191](https://github.com/murongg/markra/issues/191)) ([347f7bb](https://github.com/murongg/markra/commit/347f7bb06ed2a49c500773701c6bb292b28677dc))

### Bug Fixes

* **desktop:** restore window state and titlebar dragging ([#190](https://github.com/murongg/markra/issues/190)) ([c463b2c](https://github.com/murongg/markra/commit/c463b2cda66b5098f4ba90aab5ca3739cb9ea75f))

## [0.6.9](https://github.com/murongg/markra/compare/v0.6.8...v0.6.9) (2026-06-04)

### Bug Fixes

* **editor:** exit blockquotes on Enter ([#187](https://github.com/murongg/markra/issues/187)) ([94c59de](https://github.com/murongg/markra/commit/94c59de97cc7e25e95541599392f2f59279b93b1)), closes [#182](https://github.com/murongg/markra/issues/182)

## [0.6.8](https://github.com/murongg/markra/compare/v0.6.7...v0.6.8) (2026-06-04)

### Bug Fixes

* **desktop:** allow confirmed window destroy ([#186](https://github.com/murongg/markra/issues/186)) ([787398a](https://github.com/murongg/markra/commit/787398a49be13114940d499761ed8cefc5725e2f))

## [0.6.7](https://github.com/murongg/markra/compare/v0.6.6...v0.6.7) (2026-06-03)

### Features

* **menu:** add self-drawn context menus ([#183](https://github.com/murongg/markra/issues/183)) ([f906304](https://github.com/murongg/markra/commit/f906304ac7b4f88ae919cfeeab00efac61085605))

## [0.6.6](https://github.com/murongg/markra/compare/v0.6.5...v0.6.6) (2026-06-03)

### Features

* **app:** add outline folding controls ([#177](https://github.com/murongg/markra/issues/177)) ([48e5332](https://github.com/murongg/markra/commit/48e5332b87cca75e7aa89f62102c27abcfb23e24))
* **editor:** add highlight to selection toolbar ([#180](https://github.com/murongg/markra/issues/180)) ([de7e1f5](https://github.com/murongg/markra/commit/de7e1f56aa54723afdc2ba5e9b4e989f8a1cf20e)), closes [#173](https://github.com/murongg/markra/issues/173)

### Bug Fixes

* **app:** protect unsaved markdown on close ([#181](https://github.com/murongg/markra/issues/181)) ([3c9799d](https://github.com/murongg/markra/commit/3c9799d9ea869d0ff9e50dbc5cc08d348449831e))

## [0.6.5](https://github.com/murongg/markra/compare/v0.6.4...v0.6.5) (2026-06-03)

### Bug Fixes

* **app:** improve overflowing document tab scrolling ([#174](https://github.com/murongg/markra/issues/174)) ([5489f39](https://github.com/murongg/markra/commit/5489f391db0b64b5d0ef1bdb3e65fb1bda447e0a))
* **app:** improve web file creation and tab scrolling ([#175](https://github.com/murongg/markra/issues/175)) ([61a07e8](https://github.com/murongg/markra/commit/61a07e89a8a3672ca9e50a8a829b48dcce639083))
* **editor:** keep collapsed heading enter visible ([#176](https://github.com/murongg/markra/issues/176)) ([af2c1c4](https://github.com/murongg/markra/commit/af2c1c4f1c8dc63a3fcd8027466a645229385c77))

## [0.6.4](https://github.com/murongg/markra/compare/v0.6.3...v0.6.4) (2026-06-02)

### Bug Fixes

* **titlebar:** align web with Windows layout ([#170](https://github.com/murongg/markra/issues/170)) ([318dea6](https://github.com/murongg/markra/commit/318dea63b4b36d31386147e1c373b77c8a6039ef))

## [0.6.3](https://github.com/murongg/markra/compare/v0.6.2...v0.6.3) (2026-06-02)

### Bug Fixes

* **app:** keep Windows titlebar actions clear of AI panel ([#167](https://github.com/murongg/markra/issues/167)) ([0e4fed3](https://github.com/murongg/markra/commit/0e4fed36faf6a1203c17f5769391d45b0a401bce))
* **app:** preserve template blanks and root creates ([#166](https://github.com/murongg/markra/issues/166)) ([87650e3](https://github.com/murongg/markra/commit/87650e3546de08ad384b359c500094a5bf1e1e6a))

## [0.6.2](https://github.com/murongg/markra/compare/v0.6.1...v0.6.2) (2026-06-01)

### Features

* **editor:** add heading level toolbar controls ([#164](https://github.com/murongg/markra/issues/164)) ([b2b1d91](https://github.com/murongg/markra/commit/b2b1d914d15a472a0f6522763669b09c18d41c2d)), closes [#155](https://github.com/murongg/markra/issues/155)
* **editor:** split and extend selection tools ([#162](https://github.com/murongg/markra/issues/162)) ([761e7f6](https://github.com/murongg/markra/commit/761e7f64cf9e955ff2561f84df17e42b8e2a3d87)), closes [#155](https://github.com/murongg/markra/issues/155)

### Bug Fixes

* **editor:** improve inserted table display ([#165](https://github.com/murongg/markra/issues/165)) ([90eb581](https://github.com/murongg/markra/commit/90eb5810dc7c4d12876930bc01dd072bb9fb85ea)), closes [#161](https://github.com/murongg/markra/issues/161)

## [0.6.1](https://github.com/murongg/markra/compare/v0.6.0...v0.6.1) (2026-05-31)

### Features

* **images:** add PicGo and PicList uploads ([#152](https://github.com/murongg/markra/issues/152)) ([cc76974](https://github.com/murongg/markra/commit/cc7697481b4873eac3b5a3be1f71d5314610c511)), closes [#147](https://github.com/murongg/markra/issues/147)

## [0.6.0](https://github.com/murongg/markra/compare/v0.6.0-beta.1...v0.6.0) (2026-05-30)

### Bug Fixes

* **editor:** keep intraword underscores literal ([#150](https://github.com/murongg/markra/issues/150)) ([b8b13f3](https://github.com/murongg/markra/commit/b8b13f3effd950564d5afe6809965aabe59199df)), closes [#146](https://github.com/murongg/markra/issues/146)
* **editor:** render task lists as interactive checkboxes ([#151](https://github.com/murongg/markra/issues/151)) ([6d1f906](https://github.com/murongg/markra/commit/6d1f9065fd9cfed2be1d26992a4010e44b52ae7a))

## [0.6.0-beta.1](https://github.com/murongg/markra/compare/v0.5.6...v0.6.0-beta.1) (2026-05-29)

### Features

* **web:** add shared app runtime ([ea94fcf](https://github.com/murongg/markra/commit/ea94fcfd13754d5851796b3126588a93bb5453a5))

### Bug Fixes

* **desktop:** avoid blocking markdown open dialog ([3233595](https://github.com/murongg/markra/commit/32335951542039fd1489c3773601c752c5ea89d9)), closes [#141](https://github.com/murongg/markra/issues/141)

## [0.5.6](https://github.com/murongg/markra/compare/v0.5.5...v0.5.6) (2026-05-25)

### Features

* **tabs:** add cancel side-by-side menu action ([06859d6](https://github.com/murongg/markra/commit/06859d6936657dca35e1f02d0418e7c0c1f7f822))

### Bug Fixes

* **tabs:** stabilize drag-to-side splitting ([cefeaa2](https://github.com/murongg/markra/commit/cefeaa2fffd24a273b4e5f3f9bfdb73db41eed3b))

## [0.5.5](https://github.com/murongg/markra/compare/v0.5.4...v0.5.5) (2026-05-25)

### Features

* **settings:** add automatic update toggle ([8f8a69d](https://github.com/murongg/markra/commit/8f8a69d177a24b218c93dd21e0d222798f7bd025))

### Bug Fixes

* **menu:** hide editor menus in settings window ([b07e20e](https://github.com/murongg/markra/commit/b07e20e88a64c1e2238b749bb08afc2437e41aa1))

## [0.5.4](https://github.com/murongg/markra/compare/v0.5.3...v0.5.4) (2026-05-24)

### Features

* **ai:** add runtime context to document prompts ([45ebe46](https://github.com/murongg/markra/commit/45ebe46555a528acadca91c26e92bb155ce605f2))

### Bug Fixes

* **desktop:** keep titlebar tabs clear of AI panel ([42b7bbd](https://github.com/murongg/markra/commit/42b7bbd92a62557bfd5d9db4f504fd334255be3c))

## [0.5.3](https://github.com/murongg/markra/compare/v0.5.2...v0.5.3) (2026-05-24)

### Features

* **editor:** support frontmatter blocks ([607d2b8](https://github.com/murongg/markra/commit/607d2b80c96152c971d9d06f27727cb7ea73cab1))
* **editor:** support Hugo math delimiters ([4959045](https://github.com/murongg/markra/commit/4959045f25a55cc31f8f5219f7ac168530493e6a))

## [0.5.2](https://github.com/murongg/markra/compare/v0.5.1...v0.5.2) (2026-05-24)

### Features

* **desktop:** add Pandoc export formats ([63f9136](https://github.com/murongg/markra/commit/63f9136d70470e898eedb191de2b92aac0757980)), closes [#127](https://github.com/murongg/markra/issues/127)

## [0.5.1](https://github.com/murongg/markra/compare/v0.5.0...v0.5.1) (2026-05-22)

### Features

* **ai:** add agent message actions ([226cea4](https://github.com/murongg/markra/commit/226cea4e03b05c862baea12bf6987494548cd608)), closes [#104](https://github.com/murongg/markra/issues/104)

## [0.5.0](https://github.com/murongg/markra/compare/v0.4.0...v0.5.0) (2026-05-22)

### Features

* **desktop:** add file tree sorting ([d0d76a5](https://github.com/murongg/markra/commit/d0d76a5e2daaf0290fe4335407e8bf9254bf0817)), closes [#112](https://github.com/murongg/markra/issues/112)
* **desktop:** support file tree drag moves ([851d1ed](https://github.com/murongg/markra/commit/851d1edc5d1b4d59fa35c40ce595b8f70f242cc9)), closes [#117](https://github.com/murongg/markra/issues/117)
* **editor:** add GitHub alert syntax setting ([b365da6](https://github.com/murongg/markra/commit/b365da642c38f9c79360102058de765c85bf2b15))
* **editor:** add highlight syntax setting ([7d0de74](https://github.com/murongg/markra/commit/7d0de74385b600adace7643e60ec125d5999126d))

### Bug Fixes

* **editor:** keep dollar amounts out of math rendering ([cfdec30](https://github.com/murongg/markra/commit/cfdec300597b2a62f4af5c961ba2976cb7e083b1))
* **editor:** keep headings editable in visual mode ([d87b86a](https://github.com/murongg/markra/commit/d87b86a17b2431236f8d4a616c4a280217113888)), closes [#123](https://github.com/murongg/markra/issues/123)
* **editor:** remove heading divider lines ([87b64b0](https://github.com/murongg/markra/commit/87b64b0a5ad910453d53a3c174973b98d50ae6f2)), closes [#123](https://github.com/murongg/markra/issues/123)

## [0.3.0](https://github.com/murongg/markra/compare/v0.2.1...v0.3.0) (2026-05-21)

### Features

* **desktop:** add document search and replace ([0d6c25e](https://github.com/murongg/markra/commit/0d6c25ef9dd454011e1f1e3971f61948c4df629a))

## [0.2.1](https://github.com/murongg/markra/compare/v0.2.0...v0.2.1) (2026-05-21)

### Bug Fixes

* **desktop:** refresh restored tab editors ([df508cd](https://github.com/murongg/markra/commit/df508cdf497be1f9b4b17ab134d94d8b880c928e))

## [0.2.0](https://github.com/murongg/markra/compare/v0.1.28...v0.2.0) (2026-05-21)

### Features

* **templates:** add markdown template management ([d185835](https://github.com/murongg/markra/commit/d1858356c421b07ee4a68635945f9c0b07ebbfc7))

## [0.1.28](https://github.com/murongg/markra/compare/v0.1.27...v0.1.28) (2026-05-20)

### Features

* **editor:** support LaTeX macro definitions ([a1708fe](https://github.com/murongg/markra/commit/a1708feb2c392f9b792a68a6fb95bef355ee000f)), closes [#105](https://github.com/murongg/markra/issues/105)

## [0.1.27](https://github.com/murongg/markra/compare/v0.1.26...v0.1.27) (2026-05-20)

### Bug Fixes

* **desktop:** restore update-restarted windows ([0e7c6ce](https://github.com/murongg/markra/commit/0e7c6cefde78d2215498cebb62f5431ceddd1b6c)), closes [#109](https://github.com/murongg/markra/issues/109)

## [0.1.26](https://github.com/murongg/markra/compare/v0.1.25...v0.1.26) (2026-05-20)

### Features

* **desktop:** add side-by-side document tabs ([7ac200d](https://github.com/murongg/markra/commit/7ac200d7a0517923009bd9ebaa1db4fddac06e78))

### Bug Fixes

* **desktop:** polish file tree context menus ([1d9c860](https://github.com/murongg/markra/commit/1d9c860adb04260911c1c72437acd89ecac83589))
* **editor:** enforce read-only editor controls ([d3a9456](https://github.com/murongg/markra/commit/d3a9456e71d2f0bfaaf74f68b981bbc416a0a9c3))

## [0.1.25](https://github.com/murongg/markra/compare/v0.1.24...v0.1.25) (2026-05-20)

### Bug Fixes

* **editor:** use theme-aware text cursor ([f450859](https://github.com/murongg/markra/commit/f45085992ed135abd31d59d494c8143276728707))

## [0.1.24](https://github.com/murongg/markra/compare/v0.1.23...v0.1.24) (2026-05-20)

### Bug Fixes

* **desktop:** offset outline navigation below titlebar ([d456204](https://github.com/murongg/markra/commit/d4562048e246bec96f47d095258ec6550e7c4f64))
* **desktop:** restore workspace document tabs ([0b4b572](https://github.com/murongg/markra/commit/0b4b572e1afbbd63099780adada466e69e996a67)), closes [#97](https://github.com/murongg/markra/issues/97)

## [0.1.23](https://github.com/murongg/markra/compare/v0.1.22...v0.1.23) (2026-05-19)

### Bug Fixes

* **desktop:** show package version in settings ([abcd111](https://github.com/murongg/markra/commit/abcd111ef18569fe4af066c8c10b5e715d13f57a))
* **editor:** improve block image editing and drop targets ([fb7f976](https://github.com/murongg/markra/commit/fb7f976eb509498fa258b0b88fa21c54f2e5642f))
* **editor:** improve formula source editing ([cf2df4f](https://github.com/murongg/markra/commit/cf2df4f9106ddcf09be7b15e6fde2b5926596956))
* **editor:** remove automatic block exit paragraphs ([9d1cd98](https://github.com/murongg/markra/commit/9d1cd98a09e720dfb7f9b76ef812b737510b7245))
* **editor:** stop saving blank blocks as br tags ([ead4e6d](https://github.com/murongg/markra/commit/ead4e6df6b9e3448887b1f164968093dfedf2164))
* **i18n:** add current version translations ([c4dcffe](https://github.com/murongg/markra/commit/c4dcffed18dd435ab22aa7c537ff776208d7b8cf))

## [0.1.22](https://github.com/murongg/markra/compare/v0.1.21...v0.1.22) (2026-05-19)

### Bug Fixes

* **release:** exclude Wayland client from AppImage ([23b0726](https://github.com/murongg/markra/commit/23b0726f13521aba6032ff3407aec7aa0d345068))
* **release:** rebuild AppImage after library pruning ([350c8a8](https://github.com/murongg/markra/commit/350c8a876c22426e2598d4c6bed0009b60118a2a))
* **release:** use host GTK input method cache in AppImage ([cfd751f](https://github.com/murongg/markra/commit/cfd751f065f0e169bb0750dd68dee7358b34fedb))
* **release:** use XIM fallback for Fcitx AppImages ([9c86f8c](https://github.com/murongg/markra/commit/9c86f8cea3ab9e5e72001553d1c84e319f5eb9d5))

## [0.1.21](https://github.com/murongg/markra/compare/v0.1.20...v0.1.21) (2026-05-18)

### Bug Fixes

* **desktop:** handle missing recent markdown folders ([2f02e68](https://github.com/murongg/markra/commit/2f02e6823a278df98ded4f9555620a6c105f8e72)), closes [#76](https://github.com/murongg/markra/issues/76)

## [0.1.20](https://github.com/murongg/markra/compare/v0.1.19...v0.1.20) (2026-05-18)

### Features

* **desktop:** add read-only mode shortcut ([a6722b1](https://github.com/murongg/markra/commit/a6722b18d6c96808649a284b3adce09226d50108))
* **editor:** add Mermaid diagram previews ([c884d63](https://github.com/murongg/markra/commit/c884d63ee038ecbe62977f25f1d523f4eca38a76))

## [0.1.19](https://github.com/murongg/markra/compare/v0.1.18...v0.1.19) (2026-05-17)

### Features

* **desktop:** restore tab scroll position ([acfd991](https://github.com/murongg/markra/commit/acfd9915ffe066f577da73a97df1518b44bc5b0c))

## [0.1.18](https://github.com/murongg/markra/compare/v0.1.17...v0.1.18) (2026-05-17)

## [0.1.17](https://github.com/murongg/markra/compare/v0.1.16...v0.1.17) (2026-05-17)

### Features

* **desktop:** add folder delete context action ([ce8ca75](https://github.com/murongg/markra/commit/ce8ca75f6254ee42f54c6c275642631bb964449b)), closes [#86](https://github.com/murongg/markra/issues/86)

### Bug Fixes

* **desktop:** allow folder image previews ([93be07a](https://github.com/murongg/markra/commit/93be07a99d2dd82c80e08a9ed85e0263261df479))
* **desktop:** avoid stale editor save prompts ([813bee2](https://github.com/murongg/markra/commit/813bee23141c81d3d670c20b8361ba24e6988b04)), closes [#86](https://github.com/murongg/markra/issues/86)
* **desktop:** persist opened folder workspace state ([006fd21](https://github.com/murongg/markra/commit/006fd210f8de575581460346383524a4e6042c2c))
* **desktop:** refresh selected folders on tree changes ([d17a5a5](https://github.com/murongg/markra/commit/d17a5a5672dbfd3bec682081eb64ccd349358b36)), closes [#86](https://github.com/murongg/markra/issues/86)

## [0.1.16](https://github.com/murongg/markra/compare/v0.1.15...v0.1.16) (2026-05-17)

### Features

* **desktop:** refine sidebar and titlebar controls ([4c140b9](https://github.com/murongg/markra/commit/4c140b978ac2ca94d40a5ebad34f20a8734397c4))
* **desktop:** remember recent markdown folders ([495c3a6](https://github.com/murongg/markra/commit/495c3a6acb99498adb1f5093edca7abd16d5950b))

### Bug Fixes

* **desktop:** disable Linux window transparency ([dd2a78f](https://github.com/murongg/markra/commit/dd2a78f2f803dfb74cbc40dd2caead84ef76d449)), closes [#83](https://github.com/murongg/markra/issues/83)

## [0.1.15](https://github.com/murongg/markra/compare/v0.1.14...v0.1.15) (2026-05-17)

### Bug Fixes

* **desktop:** avoid rerunning workspace restore on source toggle ([e93ca94](https://github.com/murongg/markra/commit/e93ca948f224fca719e5fd5a4b51be5315f700c5))
* **desktop:** dock Windows sidebar footer controls ([55d4a8b](https://github.com/murongg/markra/commit/55d4a8b3ea7ce3edb70e0b310ccd1fcd721b8fef)), closes [#76](https://github.com/murongg/markra/issues/76)
* **desktop:** keep Windows titlebar actions clickable ([a0c3834](https://github.com/murongg/markra/commit/a0c383478e7c7b73ca91400e50eccff4c92bcb1b)), closes [#76](https://github.com/murongg/markra/issues/76)
* **desktop:** theme app scrollbars ([32689ce](https://github.com/murongg/markra/commit/32689ce955336baad9eb1bfa04911e3c6e7d0e6f)), closes [#76](https://github.com/murongg/markra/issues/76)

## [0.1.14](https://github.com/murongg/markra/compare/v0.1.13...v0.1.14) (2026-05-17)

### Features

* **editor:** add collapsible nested lists ([aee3490](https://github.com/murongg/markra/commit/aee3490e9896199c41c39eebb03cefea43c41626)), closes [#79](https://github.com/murongg/markra/issues/79)
* **editor:** improve list item interactions ([a1b5a75](https://github.com/murongg/markra/commit/a1b5a7596d8f0ea934d8315b4dff92860287d7db)), closes [#79](https://github.com/murongg/markra/issues/79)

### Bug Fixes

* **editor:** anchor block toolbar near first line ([de14374](https://github.com/murongg/markra/commit/de14374f5405caafd978548079928468c8f4faa4)), closes [#79](https://github.com/murongg/markra/issues/79)
* **editor:** keep tab indentation inside text blocks ([95f8fb0](https://github.com/murongg/markra/commit/95f8fb0ab62d69172cfe3e8342c9fbc48ff5461e)), closes [#79](https://github.com/murongg/markra/issues/79)

## [0.1.13](https://github.com/murongg/markra/compare/v0.1.12...v0.1.13) (2026-05-16)

### Bug Fixes

* **ai:** soften command input border ([a5d3938](https://github.com/murongg/markra/commit/a5d393871254e1fa26652ad5982a6235bcdf216c))
* **desktop:** align Windows titlebar tabs ([f9e1d1b](https://github.com/murongg/markra/commit/f9e1d1b5dc858a180cd1601acdfcc145a0e62ad4))
* **desktop:** hide file tree resize hover indicator ([6951349](https://github.com/murongg/markra/commit/6951349cc048f423b8dce30825fa993c83796c1e))
* **desktop:** route native menu commands to focused window ([dcb9cfd](https://github.com/murongg/markra/commit/dcb9cfd20c5180e1e4cba3538d75505f33cd5e3e))
* **theme:** restore editor link colors ([2c8e27f](https://github.com/murongg/markra/commit/2c8e27f12a6cc823e066052efa3fa28b057754d4))

## [0.1.12](https://github.com/murongg/markra/compare/v0.1.11...v0.1.12) (2026-05-16)

### Bug Fixes

* **build:** keep node aliases out of tests ([eea2a84](https://github.com/murongg/markra/commit/eea2a8423a0fd7fe27047f029696025cef3fa8f0))
* **theme:** align ink accent across UI ([a698388](https://github.com/murongg/markra/commit/a69838896fd764a8911fa346969fd07274960ca7))

## [0.1.11](https://github.com/murongg/markra/compare/v0.1.10...v0.1.11) (2026-05-16)

### Features

* **desktop:** add document tab context menu ([62e34ae](https://github.com/murongg/markra/commit/62e34ae3f08c4641d1b81b94eb530d5c52137b8d))
* **desktop:** add source visual split mode ([8911ce1](https://github.com/murongg/markra/commit/8911ce1da3ae406e808cff0ba008d4e93fa8179a))

## [0.1.10](https://github.com/murongg/markra/compare/v0.1.9...v0.1.10) (2026-05-16)

### Features

* **editor:** add heading section folding ([b9a12db](https://github.com/murongg/markra/commit/b9a12dbc59907bd6f84cf1b71c9e6d9e00fea327)), closes [#41](https://github.com/murongg/markra/issues/41)

## [0.1.9](https://github.com/murongg/markra/compare/v0.1.8...v0.1.9) (2026-05-15)

### Features

* **editor:** add GitHub-style callout blocks ([70a14fb](https://github.com/murongg/markra/commit/70a14fb720813757bc0a14678640ac24147f5a47)), closes [#42](https://github.com/murongg/markra/issues/42)

## [0.1.8](https://github.com/murongg/markra/compare/v0.1.7...v0.1.8) (2026-05-15)

### Features

* **desktop:** add custom theme management controls ([e619c53](https://github.com/murongg/markra/commit/e619c53c1c66884c295a480346df8ef0d107dd59))
* **desktop:** add custom themes and code copy controls ([e30b33e](https://github.com/murongg/markra/commit/e30b33e1632124b9e1ffe9f2adb6aa7201d53189))

## [0.1.7](https://github.com/murongg/markra/compare/v0.1.6...v0.1.7) (2026-05-15)

### Features

* **editor:** add standard markdown document links ([39237e1](https://github.com/murongg/markra/commit/39237e19e4fa5051dfdc3ab48b527d335bdd3381))

## [0.1.6](https://github.com/murongg/markra/compare/v0.1.5...v0.1.6) (2026-05-15)

### Features

* **editor:** open slash menu after adding block ([8b78605](https://github.com/murongg/markra/commit/8b78605667cfb9e62414013e3c46c6432547de72))

### Bug Fixes

* **desktop:** keep Windows tabs from covering file tree ([96fcb24](https://github.com/murongg/markra/commit/96fcb24930e7efba5d5513a6a587f60740527d07))
* **editor:** add blank block from list item handle ([8094e85](https://github.com/murongg/markra/commit/8094e85506b21ef34d7f5a1bbba313c621f63993))
* **editor:** handle slash menu text clicks ([f41c02b](https://github.com/murongg/markra/commit/f41c02b683248469e8722fac17f2cd49ee03a9fe))
* **editor:** keep hovered slash options clickable ([dde3964](https://github.com/murongg/markra/commit/dde396410660433a26b54b3630ade19227f5cc5d))
* **editor:** run slash command clicks after block add ([7847c7b](https://github.com/murongg/markra/commit/7847c7b15087c09a50ed45f02c17403309607db4))

## [0.1.5](https://github.com/murongg/markra/compare/v0.1.3...v0.1.5) (2026-05-15)

### Features

* **ai:** add selection AI display mode ([74864aa](https://github.com/murongg/markra/commit/74864aadac9660a6cfd31ab584888e0fc3f32981))
* **ai:** improve inline command workflow ([29a88fb](https://github.com/murongg/markra/commit/29a88fb759e223666eb634cb4af69fb24556daf2))
* **editor:** add block drag sorting ([272db6e](https://github.com/murongg/markra/commit/272db6e23242b07d05d562f88bf17904e38eb60d))
* **settings:** group AI controls and provider settings ([4023977](https://github.com/murongg/markra/commit/4023977468d3195ca21f64c8a821c7b4e154b29b))

### Bug Fixes

* **ai:** avoid layered selection hold ([960a3bc](https://github.com/murongg/markra/commit/960a3bc3fb1a04c64408b0518ef7aa26cd288048))
* **ai:** respect app language for translation target ([8b48586](https://github.com/murongg/markra/commit/8b485861aeec6cd22f0a9450dfd03202e163d1eb))
* **ai:** target translation defaults to app language ([7a4f82e](https://github.com/murongg/markra/commit/7a4f82e7c991adecae79b8c05cba1c79c2570b3e))
* **i18n:** add selection AI locale labels ([c570753](https://github.com/murongg/markra/commit/c5707539fc7935f63b529912cc0a191c0f226295))
* **markdown:** count CJK characters in word count ([9eae830](https://github.com/murongg/markra/commit/9eae83003caa87d3ba399577d4728dcd966cb89f))
* **release:** avoid caching cargo shims ([4c370a9](https://github.com/murongg/markra/commit/4c370a96f663afdfbb538d0022120c20a9076bb2))
* **titlebar:** align document tabs with editor pane ([8dae80b](https://github.com/murongg/markra/commit/8dae80b07b29bf7f974a7db3d2d440708bd80a2a))
* **titlebar:** align Windows document tabs ([b8e7d41](https://github.com/murongg/markra/commit/b8e7d41d0a1db0b9811c9fa9d5345d5cd4f5fc6c))

## [0.1.3](https://github.com/murongg/markra/compare/v0.1.2...v0.1.3) (2026-05-14)

### Features

* **desktop:** add configurable image storage ([1226f23](https://github.com/murongg/markra/commit/1226f2343649233f3fb2d8f98f88920443841534))
* **editor:** add slash commands and improve quote behavior ([25306b9](https://github.com/murongg/markra/commit/25306b90b1b7225576f34f620629c4dd9c75ddb6))
* **editor:** transfer pasted web images ([da4fbe7](https://github.com/murongg/markra/commit/da4fbe7c26d7aea45f7c0b86939fd681a0ed37c7))

## [0.1.2](https://github.com/murongg/markra/compare/v0.1.1...v0.1.2) (2026-05-14)

### Features

* **desktop:** customize titlebar actions ([f036372](https://github.com/murongg/markra/commit/f036372e6a51d6164e04b56606a3377fbd2fb893))

### Bug Fixes

* **desktop:** open associated markdown files ([eacd44c](https://github.com/murongg/markra/commit/eacd44c5bb6dc9fe97a9347954e76ef7c29c0f8f)), closes [#51](https://github.com/murongg/markra/issues/51)

## [0.1.1](https://github.com/murongg/markra/compare/v0.1.0...v0.1.1) (2026-05-13)

### Features

* **desktop:** add about metadata and update menu ([f2b71cb](https://github.com/murongg/markra/commit/f2b71cba95f5600755d1fffa2404e58672940c99)), closes [#36](https://github.com/murongg/markra/issues/36)
* **editor:** add resizable writing width ([9ce4097](https://github.com/murongg/markra/commit/9ce4097326465e79c766a03eeb7951dc6848f6e0))

## [0.1.0](https://github.com/murongg/markra/compare/v0.0.22...v0.1.0) (2026-05-13)

### Bug Fixes

* **editor:** delete image when source markdown is cleared ([a2c3124](https://github.com/murongg/markra/commit/a2c31242599df3b2804bd4c32fbb55ebef286533)), closes [#34](https://github.com/murongg/markra/issues/34)

## [0.0.22](https://github.com/murongg/markra/compare/v0.0.21...v0.0.22) (2026-05-13)

### Features

* **desktop:** add document tabs ([1c59434](https://github.com/murongg/markra/commit/1c59434c7eefcf834a042dbbf9fef9a27dba23d0))
* **desktop:** rename files from tabs ([1c1fd35](https://github.com/murongg/markra/commit/1c1fd350142e7bab78b4204e9e2984e3fe15a5ee))

### Bug Fixes

* **desktop:** ignore equivalent editor updates ([612c4ae](https://github.com/murongg/markra/commit/612c4aed240a081f8f30c5a69898e473f8f85c83))
* **desktop:** localize markdown picker language ([b871500](https://github.com/murongg/markra/commit/b871500d4a2d174790b39ea6cccfe0346fa11450))
* **desktop:** render soft line breaks in exports ([ca69a97](https://github.com/murongg/markra/commit/ca69a972b7c88eecae6bdda8c3397e2972232374))
* **desktop:** solidify titlebar surface ([89de53b](https://github.com/murongg/markra/commit/89de53b06b1bb5f0beee75ab1ce837a5bfdf3924))
* **editor:** improve code wrapping and highlighting ([1629d83](https://github.com/murongg/markra/commit/1629d830b2a64504423a079bfafaa6715a96a010))
* **editor:** normalize expanded heading source ([2ee2c28](https://github.com/murongg/markra/commit/2ee2c28fc2d0b74170c97f9696bd402000f73be9))
* **editor:** preserve display math rendering and caret flow ([601b4d5](https://github.com/murongg/markra/commit/601b4d51adc33e03ec8dc4134ff1315bfc1825da))

## [0.0.21](https://github.com/murongg/markra/compare/v0.0.20...v0.0.21) (2026-05-13)

### Features

* **desktop:** add close current file shortcut ([3ccc603](https://github.com/murongg/markra/commit/3ccc603d75dbcceef892027347bb674b3b6fec62)), closes [#20](https://github.com/murongg/markra/issues/20)

### Bug Fixes

* **desktop:** allow folder opens from Windows titlebar ([af4f7da](https://github.com/murongg/markra/commit/af4f7da1fe9f9703d7a2d521c2ef27c6bb7ce1dd))
* **desktop:** support folder opens from native menu ([972514c](https://github.com/murongg/markra/commit/972514ca21bbbd64471fa372afc428be2a732414))
* **editor:** expand headings to markdown source ([073bc7b](https://github.com/murongg/markra/commit/073bc7b7c0b1b404f0126871147ecd35ff194878)), closes [#18](https://github.com/murongg/markra/issues/18)

## [0.0.20](https://github.com/murongg/markra/compare/v0.0.19...v0.0.20) (2026-05-13)

### Features

* **settings:** add configurable shortcuts ([6d8e2ef](https://github.com/murongg/markra/commit/6d8e2ef478e6176f0165a2a75a499ca55277f227))

## [0.0.19](https://github.com/murongg/markra/compare/v0.0.18...v0.0.19) (2026-05-12)

### Bug Fixes

* **editor:** avoid covering code with language selector ([2a996ff](https://github.com/murongg/markra/commit/2a996ffd8c4b3d0f11081612a5225f55d743df0b))
* **editor:** avoid false dirty state detection ([e33bf83](https://github.com/murongg/markra/commit/e33bf8367f75f013ef7a58b4ce212ac5dd33a7b2))

## [0.0.18](https://github.com/murongg/markra/compare/v0.0.17...v0.0.18) (2026-05-12)

### Features

* **desktop:** add PDF and HTML export ([31ed6b2](https://github.com/murongg/markra/commit/31ed6b271bb0f8d94c215eeecc6a03382ebea91d))

### Bug Fixes

* **desktop:** stabilize native menu commands ([31b06a2](https://github.com/murongg/markra/commit/31b06a23a1281fefb025d28b6b0305d93a5bf358)), closes [#13](https://github.com/murongg/markra/issues/13)

## [0.0.17](https://github.com/murongg/markra/compare/v0.0.16...v0.0.17) (2026-05-12)

### Features

* **editor:** enrich native context menu ([732d444](https://github.com/murongg/markra/commit/732d4442d1e35207b11c89ce9a86169051aca883))

## [0.0.16](https://github.com/murongg/markra/compare/v0.0.15...v0.0.16) (2026-05-12)

### Features

* **editor:** add markdown source mode ([6f9e3c1](https://github.com/murongg/markra/commit/6f9e3c1162782bda95a38d03486bf1dd90b21743))

## [0.0.15](https://github.com/murongg/markra/compare/v0.0.14...v0.0.15) (2026-05-12)

### Features

* **editor:** add editable code block highlighting ([d2e88ff](https://github.com/murongg/markra/commit/d2e88ff592d2175625704a561d688992a184443e))
* **editor:** render math formulas ([1f6206f](https://github.com/murongg/markra/commit/1f6206fbd6694983e280896a3efc2b23526b8d6c))

### Bug Fixes

* **editor:** disable substitutions in code blocks ([54c5050](https://github.com/murongg/markra/commit/54c505055beaee72f168eaa44d25b68995c94956))
* **editor:** improve math formula editing ([8d246df](https://github.com/murongg/markra/commit/8d246df989c7c82c1e1648d2238299ad55b3909e))

## [0.0.14](https://github.com/murongg/markra/compare/v0.0.13...v0.0.14) (2026-05-12)

### Features

* **editor:** add AI panel command toggle ([e30c432](https://github.com/murongg/markra/commit/e30c432a4557cb8fe10b27b77e319d6918990755))

## [0.0.13](https://github.com/murongg/markra/compare/v0.0.12...v0.0.13) (2026-05-12)

## [0.0.12](https://github.com/murongg/markra/compare/v0.0.11...v0.0.12) (2026-05-11)

### Bug Fixes

* **desktop:** center app toasts ([b0cc94b](https://github.com/murongg/markra/commit/b0cc94b780d9a3d4b1114ac181797fd952efeabc))
* **desktop:** try local proxies for updates ([dcd7cfd](https://github.com/murongg/markra/commit/dcd7cfd38ae1cdba6f1174096529fc742aec4727))

## [0.0.11](https://github.com/murongg/markra/compare/v0.0.10...v0.0.11) (2026-05-11)

### Bug Fixes

* **desktop:** center macOS window control glyphs ([83d1fd6](https://github.com/murongg/markra/commit/83d1fd6889cfb5cfe42820d6369aaace88399250))

## [0.0.10](https://github.com/murongg/markra/compare/v0.0.9...v0.0.10) (2026-05-11)

### Features

* **desktop:** download updates in background ([059d7c2](https://github.com/murongg/markra/commit/059d7c22ecdb5a6f07ed8822a643834beff9d6af))

### Bug Fixes

* **desktop:** compile settings window chrome on Windows ([f03850e](https://github.com/murongg/markra/commit/f03850ea3bd73406b119dcc9a153f1df6ab92f68))

## [0.0.9](https://github.com/murongg/markra/compare/v0.0.8...v0.0.9) (2026-05-11)

### Bug Fixes

* **desktop:** self draw macOS window controls ([0778f7c](https://github.com/murongg/markra/commit/0778f7cb361ab0ca1d9d32b6a8135d4cd9c02223))

## [0.0.8](https://github.com/murongg/markra/compare/v0.0.7...v0.0.8) (2026-05-11)

### Bug Fixes

* **desktop:** align update toast icon ([e33a076](https://github.com/murongg/markra/commit/e33a0766cd73d8e2e0caf5868dc52d2e677d67f8))
* **desktop:** block default context menus in production ([221a4f9](https://github.com/murongg/markra/commit/221a4f9f98dc9cb9a593802345d4d9db0cc8c07e))
* **desktop:** compact Windows settings chrome ([bb2e240](https://github.com/murongg/markra/commit/bb2e24073b32c792003ff01db6132426188160d8))
* **desktop:** remove Windows settings header gap ([4c9dbab](https://github.com/murongg/markra/commit/4c9dbabd5278b350c2571dd4406912168f57516f))

## [0.0.7](https://github.com/murongg/markra/compare/v0.0.6...v0.0.7) (2026-05-11)

### Features

* **desktop:** add app update checks ([a688ed9](https://github.com/murongg/markra/commit/a688ed9c5ffe1dcddb70bcdb951e6586e0044c57))

### Bug Fixes

* **i18n:** add update translations ([35375cb](https://github.com/murongg/markra/commit/35375cb5d7bd1f5071c997adf067cefe0727185f))

## [0.0.6](https://github.com/murongg/markra/compare/v0.0.5...v0.0.6) (2026-05-11)

### Bug Fixes

* **desktop:** preserve Windows titlebar header ([103dfaf](https://github.com/murongg/markra/commit/103dfaffd8069f440d98237679988d6ca564255e))
* **desktop:** right-align Windows title actions ([24be97a](https://github.com/murongg/markra/commit/24be97a3d38fb9b719b0e99dad01f5c2490a5e93))

## [0.0.5](https://github.com/murongg/markra/compare/v0.0.4...v0.0.5) (2026-05-11)

### Bug Fixes

* **desktop:** remove Windows custom titlebar gap ([57f5d53](https://github.com/murongg/markra/commit/57f5d533d15e602e802ca71586b2e5d6fdace297))

## [0.0.4](https://github.com/murongg/markra/compare/v0.0.3...v0.0.4) (2026-05-11)

### Bug Fixes

* **ai:** preserve markdown source in editor context ([1fda637](https://github.com/murongg/markra/commit/1fda637c1733771003e99246315f04f8942d2280))
* **desktop:** clear active document after tree delete ([364bcca](https://github.com/murongg/markra/commit/364bccaa593884c390db46351ba88cae5810064d))
* **desktop:** format Windows chrome test ([bd806ba](https://github.com/murongg/markra/commit/bd806baea35fec7ee0d13a945f6990d932348a04))
* **desktop:** polish Windows window chrome ([106abee](https://github.com/murongg/markra/commit/106abee4e48e08f9b76665f9a27d40ca20b794c9))
* **editor:** allow exiting terminal markdown blocks ([ccffd36](https://github.com/murongg/markra/commit/ccffd363409a49b06afa78f96d1168b8d1ac2c95))

## [0.0.3](https://github.com/murongg/markra/compare/v0.0.2...v0.0.3) (2026-05-11)

### Bug Fixes

* **desktop:** prevent vendor chunk init failures ([3bd1685](https://github.com/murongg/markra/commit/3bd1685ae9c67bb12fa04e4d3521a1546ee4111f))

## [0.0.2](https://github.com/murongg/markra/compare/v0.0.1...v0.0.2) (2026-05-11)

### Bug Fixes

* **desktop:** keep milkdown vendor chunk intact ([4d5e0f2](https://github.com/murongg/markra/commit/4d5e0f241624fa96fe485812329da9780b27eb77))

## [0.0.1](https://github.com/murongg/markra/compare/cab50972a9704212d444c1a3b188c25336f9464c...v0.0.1) (2026-05-11)

### Features

* **ai-agent:** refactor tools and harden provider adapters ([d89ecad](https://github.com/murongg/markra/commit/d89ecad03003a564b84df0e57ca0f40b2bb89587))
* **ai-agent:** support multi-preview editing flows ([360798f](https://github.com/murongg/markra/commit/360798f67adc50d4f38ddd4e8c6aad0873724eb1))
* **ai:** add agent editing workflow ([a1d7d22](https://github.com/murongg/markra/commit/a1d7d22def513c41ebc6c71f6905516125186dc3))
* **ai:** add DeepSeek thinking toggle ([a80f428](https://github.com/murongg/markra/commit/a80f4282d5c7b2dfcbb2484c91ea2ee72a87fc03))
* **ai:** add inline command bar ([3c1f672](https://github.com/murongg/markra/commit/3c1f672d46d6e81f4218716b07cfb459442e80ee))
* **ai:** add inline editing ([6a299a6](https://github.com/murongg/markra/commit/6a299a6f3051c94083f7fb11428a29076bf961dd))
* **ai:** add provider settings ([191f874](https://github.com/murongg/markra/commit/191f874bada2b7a4477008d5403ab235649a0d7a))
* **ai:** add streaming agent editor flow ([6f7a009](https://github.com/murongg/markra/commit/6f7a00949067445948a37040acd7392a78c7b2d9))
* **ai:** add web search support ([4b0029f](https://github.com/murongg/markra/commit/4b0029fe1def2ff32fc45db1c97091b2a61b821b))
* **ai:** improve agent editing workflow ([9e5de1c](https://github.com/murongg/markra/commit/9e5de1ce3adb6091cdbf10bfc177e4e631ccfbb6))
* **ai:** improve preview confirmation ([4a47af5](https://github.com/murongg/markra/commit/4a47af56393b85fb2ce9d357eae68fe428d3d29c))
* **ai:** improve preview interactions ([f085c18](https://github.com/murongg/markra/commit/f085c18b4afee68d351003e36f07839277c53da8))
* **ai:** improve reasoning controls and provider setup ([3a06fbe](https://github.com/murongg/markra/commit/3a06fbe6fe0b7d0a308f358987d477dc3ebd0a77))
* **ai:** inspect document images with tools ([2904885](https://github.com/murongg/markra/commit/2904885e011bfd986f6d9ed240e99fb1a421b6e4))
* **ai:** let agent read workspace markdown files ([ba5e0e5](https://github.com/murongg/markra/commit/ba5e0e5a7a84da5c6c94d483d9e89b05e639c388))
* **ai:** organize agent sessions ([c407e02](https://github.com/murongg/markra/commit/c407e02e7ab70ee2158d71e756d4b597f42e7ba4))
* **ai:** polish provider configuration ([6e9c9d4](https://github.com/murongg/markra/commit/6e9c9d4c638f8fc4cb94c7e724cf56a108d66915))
* **ai:** refine agent sessions ([3636dcc](https://github.com/murongg/markra/commit/3636dcc9ceefa4d05ae1c28f46004e8f0fc1945b))
* **ai:** refine inline command flow ([3c0d4d0](https://github.com/murongg/markra/commit/3c0d4d0163907f806bc4d9cf49472f0c7edf4464))
* **ai:** refine inline editing interactions ([8e56c12](https://github.com/murongg/markra/commit/8e56c129169685345180cfee5537d2ca5a523f8e))
* **ai:** refine model pickers and agent panel ([1d25ad0](https://github.com/murongg/markra/commit/1d25ad09373b00cdcbc6741a5bac131c69ac4790))
* **ai:** refine provider catalog ([172a543](https://github.com/murongg/markra/commit/172a5435f2ba5a32724d506f3a9412cc5e405e93))
* **ai:** remember web search preference ([fd63643](https://github.com/murongg/markra/commit/fd6364318108308b6655f31095b4cc50dbe8da16))
* **ai:** restore session agent preferences ([56e2348](https://github.com/murongg/markra/commit/56e2348940ac48ddd80cbbd6fc9f5aef1205393a))
* **ai:** send markdown images to vision models ([9fedb9d](https://github.com/murongg/markra/commit/9fedb9d0e0d7f8d5a2bfcffe58bdc9b695c5dd74))
* **editor:** add table alignment controls ([8da703f](https://github.com/murongg/markra/commit/8da703fee1bd2b93be39436a0c807aa1d479ad69))
* **editor:** add table size picker ([6948c9f](https://github.com/murongg/markra/commit/6948c9f2b417e1da63a9e06a6d8c70f3c6ee9d23))
* **editor:** add visual table editing controls ([6f136d9](https://github.com/murongg/markra/commit/6f136d90f44980535151247ce35d14f568753452))
* **files:** add native file tree actions ([25d9761](https://github.com/murongg/markra/commit/25d976184b02260812fd1eb81dba450d59e04f64))
* **i18n:** localize desktop editor features ([a144a32](https://github.com/murongg/markra/commit/a144a32102611386c7dd5b259d92dd460e18c3e7))
* **images:** save pasted images and preview assets ([d222362](https://github.com/murongg/markra/commit/d2223626e91fea4dc6030ddc33801ff6d23cdbf9))
* scaffold Markra desktop editor ([cab5097](https://github.com/murongg/markra/commit/cab50972a9704212d444c1a3b188c25336f9464c))
* **settings:** add system theme preference ([fe34f20](https://github.com/murongg/markra/commit/fe34f20cb9fcde60888e1a448c3984cb78a76194))
* **settings:** streamline settings panel ([7e77f0b](https://github.com/murongg/markra/commit/7e77f0bb0df0273f23dacad348a1b5f1e4eaaa8a))
* **shell:** polish native chrome and file tree ([b80c230](https://github.com/murongg/markra/commit/b80c230f98b4bde7ebe159e4a34c014eec124cbe))
* **shell:** polish sidebar and titlebar interactions ([8a7aac7](https://github.com/murongg/markra/commit/8a7aac7acedad0d236e9b04fefd782e9a2b02037))

### Bug Fixes

* **ai:** correct document edit tools ([cd03ccf](https://github.com/murongg/markra/commit/cd03ccf3e8d7e9d4d6b870776812103cfad4f106))
* **ai:** disable agent chat without a document ([90df872](https://github.com/murongg/markra/commit/90df872e263f1c1d2e78a6355adf500ca6be71b6))
* **ai:** guard enter submit during IME composition ([c045c90](https://github.com/murongg/markra/commit/c045c9012e8b175f0be0d587fe39e2b9cfddcaff))
* **ai:** handle provider search and reasoning streams ([19ff011](https://github.com/murongg/markra/commit/19ff011b7fc5d23c074848db5319adc7b5a5953c))
* **ai:** harden sessions and document switching ([b725e3a](https://github.com/murongg/markra/commit/b725e3a10204b230093d34863a5ed2bc1a5aafe1))
* **ai:** improve stream reasoning handling ([62b406d](https://github.com/murongg/markra/commit/62b406d769c56a6a4147a7edddc95f6b9fac9b48))
* **ai:** keep active session model selection ([da395bd](https://github.com/murongg/markra/commit/da395bd727625748cb88ae13a31147296c4df27f))
* **ai:** keep agent chat scrolled to latest message ([8b63f29](https://github.com/murongg/markra/commit/8b63f292495eb069f370c77ab833dc258c629bf4))
* **ai:** render preview anchors reliably ([f2c21b4](https://github.com/murongg/markra/commit/f2c21b4ba69fbf36bba8806d9cdd8c92d1d2ec3f))
* **ai:** target document edits reliably ([d811374](https://github.com/murongg/markra/commit/d811374446865e8cb430cbbaf8cee4925c5af669))
* **ai:** update workspace on file selection ([b9a4809](https://github.com/murongg/markra/commit/b9a4809bf289546e7566df6860c39214cdc804d4))
* **ci:** point tauri checks at desktop app ([e7a8627](https://github.com/murongg/markra/commit/e7a86275047f0afacb9f85943910bca569a31a5e))
* **editor:** focus empty editor on launch ([f0dd5bf](https://github.com/murongg/markra/commit/f0dd5bf756530281091b1e013ec0c7b2271fd518))
* **editor:** open markdown links externally ([f35403a](https://github.com/murongg/markra/commit/f35403a07750e94478f2628195130835240fcb77))
* **editor:** preserve markdown source for links and images ([d651e3b](https://github.com/murongg/markra/commit/d651e3bd242be23863d878a606087362e15f1cdf))
* **editor:** render editable html blocks ([21faee0](https://github.com/murongg/markra/commit/21faee04d3dd3710b9af0ad71e56c0c864905848))
* **editor:** stabilize AI preview navigation ([db58e81](https://github.com/murongg/markra/commit/db58e818562a385524e0b2c4527370cf8a637a98))
* **file-tree:** support image asset renaming ([7d807e2](https://github.com/murongg/markra/commit/7d807e2815691fd7f1409d7409e2cb18ad7c42ef))
* **files:** handle dragged workspace folders ([564b9f8](https://github.com/murongg/markra/commit/564b9f88c0b702029a061cb58dba05e6188361bd))
* **release:** configure tauri bundle icons ([0cf30e8](https://github.com/murongg/markra/commit/0cf30e8db572323e436234e8d48dffe90bcf298f))
* **tsconfig:** expose package test projects to editors ([b7688ed](https://github.com/murongg/markra/commit/b7688ed5713139e23d17f86de884add682ab2404))

# Change Log

## 2.0.1

### Patch Changes

- Updated dependencies [3cf0875]
  - @cloudflare/intl-types@2.0.1

## 2.0.0

### Major Changes

- 6b77dd2: Support context-bearing `{ text, _context }` message leaves alongside existing
  string translation entries, nested runtime namespaces, and nested TypeScript
  authoring catalogs. Preserve context during preparation,
  normalize only message text for runtime translation and pseudolocalization, and
  retain typed interpolation parameters and existing string-only catalog types.

  Add `translationWithContext({ text, _context })` for TypeScript authoring.
  Preparation recognizes these explicitly marked message leaves while preserving
  ordinary objects as namespaces, including objects with `text` and `_context` keys.
  Generated JSON contains only the message text and context, without source markers.

  Export the shared `isTranslationMessage` validator from `@cloudflare/intl-types`
  so the runtime and AI-translation CLI use the same message contract.

  Retain recursive `IPhrases` support in `Translator` and locale loaders. Flatten
  runtime namespaces into dotted keys while keeping contextual messages as leaves;
  merge locales at the flattened-key level to preserve English fallback entries.

  Runtime objects with exactly string-valued `text` and `_context` fields are now
  message leaves rather than legacy namespaces. To retain those child translation
  IDs, flatten the namespace into dotted string entries before loading it, for
  example with `prepareTranslations`.

  Invalid catalog entries, such as numbers, arrays, or null, now throw in
  development and tests, both in `prepareTranslations` and when loading runtime
  phrases. In staging and production they are logged and skipped, so one bad
  entry cannot break a page. This includes `translationWithContext` messages with
  invalid text or context, which are reported against their key when the catalog
  is flattened.

### Patch Changes

- Updated dependencies [6b77dd2]
  - @cloudflare/intl-types@2.0.0

## 1.15.0

### Minor Changes

- 7fb610b9478: Add `onTranslationError` callback option to Translator for custom error handling. This allows consumers (like Dash) to send translation errors directly to Sentry instead of relying on console.error interception.

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.14.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.14.0...@cloudflare/intl-core@1.14.1) (2023-08-30)

### Bug Fixes

- UI-000 resolve merge conflict stratus-jest-preset ([bae9874](http://stash.cfops.it:7999/fe/stratus/commits/bae9874))

# [1.14.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.12.6...@cloudflare/intl-core@1.14.0) (2023-08-30)

### Bug Fixes

- UI-000 update packages to latest versions ([e63ce2f](http://stash.cfops.it:7999/fe/stratus/commits/e63ce2f))

### Features

- UI-5945 add stratus packages and NX packages ([6b6ad11](http://stash.cfops.it:7999/fe/stratus/commits/6b6ad11))

## [1.12.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.12.5...@cloudflare/intl-core@1.12.6) (2023-06-28)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.12.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.12.2...@cloudflare/intl-core@1.12.5) (2023-06-27)

### Bug Fixes

- **stratus:** UI-0000 update packages with wrong versions ([133a4fe](http://stash.cfops.it:7999/fe/stratus/commits/133a4fe))
- **stratus:** UI-0000 yarn update-packages-with-wrong-version ([96e6548](http://stash.cfops.it:7999/fe/stratus/commits/96e6548))

## [1.12.2](http://bitbucket.cfdata.org:7999/fe/stratus/compare/@cloudflare/intl-core@1.12.0...@cloudflare/intl-core@1.12.2) (2023-05-26)

### Bug Fixes

- **stratus:** UI-0000 `yarn update-packages-with-wrong-version` ([53c7ca0](http://bitbucket.cfdata.org:7999/fe/stratus/commits/53c7ca0))

# [1.12.0](http://bitbucket.cfdata.org:7999/fe/stratus/compare/@cloudflare/intl-core@1.11.3...@cloudflare/intl-core@1.12.0) (2023-05-23)

### Bug Fixes

- **intl-core:** UI-5742 re-enable dev errors for translation keys ([3fd8b55](http://bitbucket.cfdata.org:7999/fe/stratus/commits/3fd8b55))

### Features

- **intl-core:** UI-5743 add TranslatorError for bettery Sentry tracking ([b5cd829](http://bitbucket.cfdata.org:7999/fe/stratus/commits/b5cd829))

## [1.11.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.11.2...@cloudflare/intl-core@1.11.3) (2023-03-28)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.11.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.11.1...@cloudflare/intl-core@1.11.2) (2022-07-26)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.11.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.11.0...@cloudflare/intl-core@1.11.1) (2022-05-30)

**Note:** Version bump only for package @cloudflare/intl-core

# [1.11.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.10.4...@cloudflare/intl-core@1.11.0) (2022-05-30)

### Bug Fixes

- **stratus:** UI-5222 removing intl-core dependency from intl-types ([e95ef3e](http://stash.cfops.it:7999/fe/stratus/commits/e95ef3e))

### Features

- **stratus:** UI-5222 remove intl-core dependency from [@cloudflare](http://stash.cfops.it:7999/cloudflare)/type ([c790bf7](http://stash.cfops.it:7999/fe/stratus/commits/c790bf7))

## [1.10.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.10.3...@cloudflare/intl-core@1.10.4) (2022-02-14)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.10.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.10.0...@cloudflare/intl-core@1.10.3) (2021-10-28)

### Bug Fixes

- **stratus:** UI-000: Ran yarn run v1.18.0 ([54f1c7e](http://stash.cfops.it:7999/fe/stratus/commits/54f1c7e))

# [1.10.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.9.0...@cloudflare/intl-core@1.10.0) (2021-06-03)

### Features

- **component-logo:** UI-4370 fallback translations ([8c0321e](http://stash.cfops.it:7999/fe/stratus/commits/8c0321e))

# [1.9.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.6.4...@cloudflare/intl-core@1.9.0) (2021-05-28)

### Bug Fixes

- **stratus:** UI-4337: Ran `yarn update-packages-with-wrong-version` ([1b5c822](http://stash.cfops.it:7999/fe/stratus/commits/1b5c822))
- **stratus:** UI-4337: Ran `yarn update-packages-with-wrong-version` ([691550e](http://stash.cfops.it:7999/fe/stratus/commits/691550e))

### Features

- **intl-core:** UI-4320 better erroring for missing translation keys ([9c6cc43](http://stash.cfops.it:7999/fe/stratus/commits/9c6cc43))

## [1.6.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.6.3...@cloudflare/intl-core@1.6.4) (2021-04-29)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.6.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.6.2...@cloudflare/intl-core@1.6.3) (2021-04-29)

### Bug Fixes

- **intl-core:** UI-4298 fix type error with pseudoloc ([9181723](http://stash.cfops.it:7999/fe/stratus/commits/9181723))
- **intl-core:** UI-4298 include [@types](http://stash.cfops.it:7999/types)/node-polyglot in deps ([be2d2e4](http://stash.cfops.it:7999/fe/stratus/commits/be2d2e4))
- **intl-core:** UI-4298 vendor pseudoloc lib ([4dd2824](http://stash.cfops.it:7999/fe/stratus/commits/4dd2824))

## [1.6.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.6.1...@cloudflare/intl-core@1.6.2) (2021-04-23)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.6.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.6.0...@cloudflare/intl-core@1.6.1) (2020-12-02)

**Note:** Version bump only for package @cloudflare/intl-core

# [1.6.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.5.1...@cloudflare/intl-core@1.6.0) (2020-06-19)

### Features

- **chart-time:** UI-3515: Make chart respect 24h setting of locale ([9fd031b](http://stash.cfops.it:7999/fe/stratus/commits/9fd031b))

## [1.5.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.5.0...@cloudflare/intl-core@1.5.1) (2020-06-01)

**Note:** Version bump only for package @cloudflare/intl-core

# [1.5.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.23...@cloudflare/intl-core@1.5.0) (2020-05-28)

### Features

- **chart-time:** UI-3483: bumping d3-time-format dependency ([f33af8b](http://stash.cfops.it:7999/fe/stratus/commits/f33af8b))

## [1.4.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.21...@cloudflare/intl-core@1.4.23) (2020-04-27)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.19...@cloudflare/intl-core@1.4.21) (2020-04-25)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.18...@cloudflare/intl-core@1.4.19) (2020-04-24)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.13...@cloudflare/intl-core@1.4.18) (2020-03-12)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.13...@cloudflare/intl-core@1.4.17) (2020-03-12)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.13...@cloudflare/intl-core@1.4.16) (2020-03-12)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.13...@cloudflare/intl-core@1.4.15) (2020-03-11)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.13...@cloudflare/intl-core@1.4.14) (2020-03-11)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.11...@cloudflare/intl-core@1.4.13) (2020-02-12)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.10...@cloudflare/intl-core@1.4.11) (2020-02-05)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.9...@cloudflare/intl-core@1.4.10) (2020-02-05)

### Bug Fixes

- **intl-core:** ONB-389 lodash-es to lodash ([f231957](http://stash.cfops.it:7999/fe/stratus/commits/f231957))

## [1.4.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.5...@cloudflare/intl-core@1.4.9) (2020-02-02)

### Bug Fixes

- **intl-core:** ONB-383 Add sideEffects false ([203764d](http://stash.cfops.it:7999/fe/stratus/commits/203764d))
- **intl-core:** ONB-383 Add sideEffects false ([d8833ec](http://stash.cfops.it:7999/fe/stratus/commits/d8833ec))

## [1.4.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.5...@cloudflare/intl-core@1.4.8) (2020-02-02)

### Bug Fixes

- **intl-core:** ONB-383 Add sideEffects false ([203764d](http://stash.cfops.it:7999/fe/stratus/commits/203764d))
- **intl-core:** ONB-383 Add sideEffects false ([d8833ec](http://stash.cfops.it:7999/fe/stratus/commits/d8833ec))

## [1.4.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.4...@cloudflare/intl-core@1.4.5) (2020-01-31)

### Bug Fixes

- **intl-core:** ONB-383 Fix intl-core dependencies ([8b25dac](http://stash.cfops.it:7999/fe/stratus/commits/8b25dac))

## [1.4.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.3...@cloudflare/intl-core@1.4.4) (2020-01-17)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.1...@cloudflare/intl-core@1.4.3) (2019-12-17)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.1...@cloudflare/intl-core@1.4.2) (2019-12-17)

**Note:** Version bump only for package @cloudflare/intl-core

## [1.4.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.4.0...@cloudflare/intl-core@1.4.1) (2019-12-15)

**Note:** Version bump only for package @cloudflare/intl-core

# [1.4.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.2.4...@cloudflare/intl-core@1.4.0) (2019-11-20)

### Bug Fixes

- **stratus:** UI-2859: bump all package versions ([4cb3c90](http://stash.cfops.it:7999/fe/stratus/commits/4cb3c90))
- **stratus:** UI-2859: bump all package versions ([6db21c2](http://stash.cfops.it:7999/fe/stratus/commits/6db21c2))

### Features

- **intl-core:** REG-1471 Add strongly typed interpolation ([70a4ee8](http://stash.cfops.it:7999/fe/stratus/commits/70a4ee8))

# [1.3.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.2.4...@cloudflare/intl-core@1.3.0) (2019-11-19)

### Bug Fixes

- **stratus:** UI-2859: bump all package versions ([4cb3c90](http://stash.cfops.it:7999/fe/stratus/commits/4cb3c90))
- **stratus:** UI-2859: bump all package versions ([6db21c2](http://stash.cfops.it:7999/fe/stratus/commits/6db21c2))

### Features

- **intl-core:** REG-1471 Add strongly typed interpolation ([70a4ee8](http://stash.cfops.it:7999/fe/stratus/commits/70a4ee8))

<a name="1.2.4"></a>

## [1.2.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.2.3...@cloudflare/intl-core@1.2.4) (2019-02-03)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.2.3"></a>

## [1.2.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.2.2...@cloudflare/intl-core@1.2.3) (2019-01-09)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.2.2"></a>

## [1.2.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.2.1...@cloudflare/intl-core@1.2.2) (2018-11-28)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.2.1"></a>

## [1.2.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.2.0...@cloudflare/intl-core@1.2.1) (2018-11-02)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.2.0"></a>

# [1.2.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.1.3...@cloudflare/intl-core@1.2.0) (2018-10-30)

### Features

- **stratus-core:** UI-1464 Renaming framework-core to stratus-core and ([63cb9f0](http://stash.cfops.it:7999/fe/stratus/commits/63cb9f0))

<a name="1.1.3"></a>

## [1.1.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.1.2...@cloudflare/intl-core@1.1.3) (2018-10-29)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.1.2"></a>

## [1.1.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.1.1...@cloudflare/intl-core@1.1.2) (2018-10-29)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.1.1"></a>

## [1.1.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.1.0...@cloudflare/intl-core@1.1.1) (2018-10-26)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.1.0"></a>

# [1.1.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.15...@cloudflare/intl-core@1.1.0) (2018-10-25)

### Features

- **framework-core:** UI-1438 test cmd for framework-core ([132a932](http://stash.cfops.it:7999/fe/stratus/commits/132a932))

<a name="1.0.15"></a>

## [1.0.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.14...@cloudflare/intl-core@1.0.15) (2018-10-24)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.14"></a>

## [1.0.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.13...@cloudflare/intl-core@1.0.14) (2018-10-19)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.13"></a>

## [1.0.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.12...@cloudflare/intl-core@1.0.13) (2018-10-17)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.12"></a>

## [1.0.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.11...@cloudflare/intl-core@1.0.12) (2018-10-15)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.11"></a>

## [1.0.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.10...@cloudflare/intl-core@1.0.11) (2018-10-12)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.10"></a>

## [1.0.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.9...@cloudflare/intl-core@1.0.10) (2018-10-11)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.9"></a>

## [1.0.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.8...@cloudflare/intl-core@1.0.9) (2018-10-09)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.8"></a>

## [1.0.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.7...@cloudflare/intl-core@1.0.8) (2018-10-09)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.7"></a>

## [1.0.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.6...@cloudflare/intl-core@1.0.7) (2018-10-06)

### Bug Fixes

- **intl-core:** UI-1321 decrease package size by 20Kb
  ([5c6e8e7](http://stash.cfops.it:7999/fe/stratus/commits/5c6e8e7))

<a name="1.0.6"></a>

## [1.0.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.5...@cloudflare/intl-core@1.0.6) (2018-10-05)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.5"></a>

## [1.0.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.4...@cloudflare/intl-core@1.0.5) (2018-10-03)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.4"></a>

## [1.0.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.3...@cloudflare/intl-core@1.0.4) (2018-10-02)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.3"></a>

## [1.0.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.2...@cloudflare/intl-core@1.0.3) (2018-09-27)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.2"></a>

## [1.0.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-core@1.0.1...@cloudflare/intl-core@1.0.2) (2018-09-21)

**Note:** Version bump only for package @cloudflare/intl-core

<a name="1.0.1"></a>

## 1.0.1 (2018-09-20)

**Note:** Version bump only for package @cloudflare/intl-core

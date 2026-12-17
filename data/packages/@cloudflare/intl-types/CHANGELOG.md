# Change Log

## 2.0.1

### Patch Changes

- 3cf0875: Publish the `dist/` type declarations and `es/` build again. The previous release left them out of the package.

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

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.5.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-types@1.5.0...@cloudflare/intl-types@1.5.1) (2023-08-30)

### Bug Fixes

- UI-000 resolve merge conflict stratus-jest-preset ([bae9874](http://stash.cfops.it:7999/fe/stratus/commits/bae9874))

# [1.5.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-types@1.3.0...@cloudflare/intl-types@1.5.0) (2023-08-30)

### Bug Fixes

- UI-000 update packages to latest versions ([e63ce2f](http://stash.cfops.it:7999/fe/stratus/commits/e63ce2f))

### Features

- UI-5945 add stratus packages and NX packages ([6b6ad11](http://stash.cfops.it:7999/fe/stratus/commits/6b6ad11))

# [1.3.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-types@1.2.0...@cloudflare/intl-types@1.3.0) (2023-06-28)

### Features

- **stratus:** DX-571 Remove Country names from Dashboard language selec ([7e2f60d](http://stash.cfops.it:7999/fe/stratus/commits/7e2f60d))
- **stratus:** DX-571 Remove Country names from Dashboard language selec ([e0192bc](http://stash.cfops.it:7999/fe/stratus/commits/e0192bc))

# [1.2.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-types@1.1.1...@cloudflare/intl-types@1.2.0) (2022-07-26)

### Features

- UI-5330 make intl-types public ([1a92970](http://stash.cfops.it:7999/fe/stratus/commits/1a92970))

## [1.1.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/intl-types@1.1.0...@cloudflare/intl-types@1.1.1) (2022-05-30)

**Note:** Version bump only for package @cloudflare/intl-types

# 1.1.0 (2022-05-30)

### Bug Fixes

- **stratus:** UI-5222 PR feedback ([bf53059](http://stash.cfops.it:7999/fe/stratus/commits/bf53059))
- **stratus:** UI-5222 removing intl-core dependency from intl-types ([e95ef3e](http://stash.cfops.it:7999/fe/stratus/commits/e95ef3e))

### Features

- **stratus:** UI-5222 remove intl-core dependency from [@cloudflare](http://stash.cfops.it:7999/cloudflare)/type ([c790bf7](http://stash.cfops.it:7999/fe/stratus/commits/c790bf7))

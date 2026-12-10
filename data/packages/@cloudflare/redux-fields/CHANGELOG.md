# Change Log

## 3.0.0

### Major Changes

- 62c7678: UI-10809: Accept React 18 and 19 as peers. Measure this major release against the last registry release, 2.5.6: the package is now built with the automatic JSX runtime, so it requires React 16.14.0 or later instead of React 16.8.3. Preserve connected-component props in the emitted declarations and use React.ReactNode instead of the global JSX namespace for React 19 type compatibility.

  Runtime behavior is unchanged from the current workspace. react-redux 7.2.9 runs on React 19, but its declared peer range stops at React 18, so React 19 installs report an unmet peer. Under development StrictMode, the double mount still leaves field updates failing with a setModel TypeError on the second store update. This is pre-existing on React 18.2.0 and 19.3.0; Dash does not have a StrictMode root.

### Patch Changes

- bf8aed8: UI-11191: Remove runtime `propTypes` declarations and unused `prop-types` / `react-moment-proptypes` dependencies ahead of React 19, preserving published TypeScript declaration contracts with JSDoc prop types.

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.5.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.4.0...@cloudflare/redux-fields@2.5.0) (2023-08-30)

### Features

- UI-5949 implemenet test-affected cfsetup target ([a3befbf](http://stash.cfops.it:7999/fe/stratus/commits/a3befbf))

# [2.4.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.2.4...@cloudflare/redux-fields@2.4.0) (2023-08-30)

### Bug Fixes

- UI-000 update packages to latest versions ([e63ce2f](http://stash.cfops.it:7999/fe/stratus/commits/e63ce2f))

### Features

- UI-5945 add stratus packages and NX packages ([6b6ad11](http://stash.cfops.it:7999/fe/stratus/commits/6b6ad11))

## [2.2.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.2.1...@cloudflare/redux-fields@2.2.4) (2021-10-28)

### Bug Fixes

- **stratus:** UI-000: Ran yarn run v1.18.0 ([54f1c7e](http://stash.cfops.it:7999/fe/stratus/commits/54f1c7e))

## [2.2.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.2.0...@cloudflare/redux-fields@2.2.1) (2021-04-23)

**Note:** Version bump only for package @cloudflare/redux-fields

# [2.2.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.1.1...@cloudflare/redux-fields@2.2.0) (2020-07-07)

### Features

- **stratus:** TSX-166 Upgrade to 3.9.5 ([5e3f71f](http://stash.cfops.it:7999/fe/stratus/commits/5e3f71f))

## [2.1.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.1.0...@cloudflare/redux-fields@2.1.1) (2020-05-13)

**Note:** Version bump only for package @cloudflare/redux-fields

# [2.1.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.0.17...@cloudflare/redux-fields@2.1.0) (2020-05-13)

### Features

- **redux-fields:** BILL-7493 BILL-7663 add pattern method to regex test ([9785cc6](http://stash.cfops.it:7999/fe/stratus/commits/9785cc6))

## [2.0.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.0.15...@cloudflare/redux-fields@2.0.17) (2020-04-27)

**Note:** Version bump only for package @cloudflare/redux-fields

## [2.0.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.0.13...@cloudflare/redux-fields@2.0.15) (2020-02-12)

**Note:** Version bump only for package @cloudflare/redux-fields

## [2.0.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.0.9...@cloudflare/redux-fields@2.0.13) (2020-02-02)

**Note:** Version bump only for package @cloudflare/redux-fields

## [2.0.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.0.9...@cloudflare/redux-fields@2.0.12) (2020-02-02)

**Note:** Version bump only for package @cloudflare/redux-fields

## [2.0.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.0.7...@cloudflare/redux-fields@2.0.9) (2020-01-28)

**Note:** Version bump only for package @cloudflare/redux-fields

## [2.0.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.0.7...@cloudflare/redux-fields@2.0.8) (2020-01-27)

**Note:** Version bump only for package @cloudflare/redux-fields

## [2.0.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.0.3...@cloudflare/redux-fields@2.0.7) (2019-11-20)

### Bug Fixes

- **stratus:** UI-2859: bump all package versions ([4cb3c90](http://stash.cfops.it:7999/fe/stratus/commits/4cb3c90))
- **stratus:** UI-2859: bump all package versions ([6db21c2](http://stash.cfops.it:7999/fe/stratus/commits/6db21c2))

## [2.0.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.0.3...@cloudflare/redux-fields@2.0.6) (2019-11-19)

### Bug Fixes

- **stratus:** UI-2859: bump all package versions ([4cb3c90](http://stash.cfops.it:7999/fe/stratus/commits/4cb3c90))
- **stratus:** UI-2859: bump all package versions ([6db21c2](http://stash.cfops.it:7999/fe/stratus/commits/6db21c2))

## [2.0.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.0.2...@cloudflare/redux-fields@2.0.3) (2019-08-08)

**Note:** Version bump only for package @cloudflare/redux-fields

## [2.0.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@2.0.1...@cloudflare/redux-fields@2.0.2) (2019-08-06)

**Note:** Version bump only for package @cloudflare/redux-fields

## [2.0.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.3.3...@cloudflare/redux-fields@2.0.1) (2019-07-30)

**Note:** Version bump only for package @cloudflare/redux-fields

## [1.3.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.3.2...@cloudflare/redux-fields@1.3.3) (2019-04-01)

**Note:** Version bump only for package @cloudflare/redux-fields

## [1.3.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.3.1...@cloudflare/redux-fields@1.3.2) (2019-02-23)

**Note:** Version bump only for package @cloudflare/redux-fields

      <a name="1.3.1"></a>

## [1.3.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.3.0...@cloudflare/redux-fields@1.3.1) (2019-02-03)

**Note:** Version bump only for package @cloudflare/redux-fields

      <a name="1.3.0"></a>

# [1.3.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.2.1...@cloudflare/redux-fields@1.3.0) (2018-10-30)

### Features

- **stratus-core:** UI-1464 Renaming framework-core to stratus-core and ([63cb9f0](http://stash.cfops.it:7999/fe/stratus/commits/63cb9f0))

  <a name="1.2.1"></a>

## [1.2.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.2.0...@cloudflare/redux-fields@1.2.1) (2018-10-29)

**Note:** Version bump only for package @cloudflare/redux-fields

<a name="1.2.0"></a>

# [1.2.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.1.9...@cloudflare/redux-fields@1.2.0) (2018-10-25)

### Features

- **framework-core:** UI-1438 test cmd for framework-core ([132a932](http://stash.cfops.it:7999/fe/stratus/commits/132a932))

<a name="1.1.9"></a>

## [1.1.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.1.8...@cloudflare/redux-fields@1.1.9) (2018-10-12)

**Note:** Version bump only for package @cloudflare/redux-fields

<a name="1.1.8"></a>

## [1.1.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.1.7...@cloudflare/redux-fields@1.1.8) (2018-10-05)

**Note:** Version bump only for package @cloudflare/redux-fields

<a name="1.1.7"></a>

## [1.1.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.1.6...@cloudflare/redux-fields@1.1.7) (2018-10-03)

**Note:** Version bump only for package @cloudflare/redux-fields

<a name="1.1.6"></a>

## [1.1.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.1.5...@cloudflare/redux-fields@1.1.6) (2018-10-02)

**Note:** Version bump only for package @cloudflare/redux-fields

<a name="1.1.5"></a>

## [1.1.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.1.4...@cloudflare/redux-fields@1.1.5) (2018-09-21)

**Note:** Version bump only for package @cloudflare/redux-fields

<a name="1.1.4"></a>

## [1.1.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.1.3...@cloudflare/redux-fields@1.1.4) (2018-08-03)

**Note:** Version bump only for package @cloudflare/redux-fields

<a name="1.1.3"></a>

## [1.1.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.1.2...@cloudflare/redux-fields@1.1.3) (2018-08-03)

**Note:** Version bump only for package @cloudflare/redux-fields

<a name="1.1.2"></a>

## [1.1.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/redux-fields@1.1.1...@cloudflare/redux-fields@1.1.2) (2018-07-28)

**Note:** Version bump only for package @cloudflare/redux-fields

<a name="1.1.1"></a>

## 1.1.1 (2018-07-20)

### Bug Fixes

- **redux-fields:** UI-992: Move it to common/utils
  ([2ecf67f](http://stash.cfops.it:7999/fe/stratus/commits/2ecf67f))

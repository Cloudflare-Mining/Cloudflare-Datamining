# Change Log

## 7.0.1

### Patch Changes

- 3cf0875: Publish the `dist/` type declarations and `es/` build again. The previous release left them out of the package.
  - @cloudflare/intl-react@1.13.2

## 7.0.0

### Major Changes

- 7b6d8be: UI-10200: Release the accumulated workspace dependency contracts as majors.
  Breaking changes are measured against the latest registry releases below, not
  the already-drifted workspace manifests. This does not certify these packages
  for React 19; their remaining React peer and runtime limitations still apply.

  Compared with Payment Form 5.0.1:

  - Remove `@cloudflare/style-provider` (previously `^3.3.1`; dropped in DESENG-3213 below).
  - Require React and React DOM `>=18.0.0 <20` instead of `>=16.8.0 <20`, and add
    the `@cloudflare/kumo ^2.14.0` peer.
  - Use `@cloudflare/component-icon ^13.15.4` instead of exact `13.9.0`.
    Accumulated runtime updates also include Component Link 7 to 10, Util Sparrow
    5 to 6, Stripe React bindings 1 to 5 and Stripe.js 1 to 8.

  Compared with Filter Bar 7.3.0 and Legend 6.1.32:

  - Require the Icon peer `^13.15.4` instead of `^12.0.0`.
  - Require style-const `^6.0.1` instead of `^5.7.2`, and style-container `^8.0.1`
    instead of `^7.10.0`. Published peer minimums advance even though these catalog
    floors were already present in the workspace before this batch.
  - Filter Bar additionally requires React and React DOM `>=18.0.0 <20` instead
    of React 15/16/17, and adds Kumo `^2.14.0` and Lodash `^4.18.1` peers.
  - These majors also include accumulated runtime dependency updates.

### Patch Changes

- 054e844: UI-10728: Move component-library runtime dependencies onto the latest majors.
  Only these lines will receive the pending React 19 fixes and React 18/19 peer
  ranges. The skipped component-library majors only cascade dependency updates
  (style-container 8 and component-icon 12/13), so there are no API changes.

  - Filter Bar: `focus-trap-react` `^8.11.3` to `^11.0.6` (`focus-trap` 6.9 to
    7.8). 8.x calls `findDOMNode`, which React 19 removed; 11.0.2 is the first
    release that also reads refs without a React 19 warning. 11.x needs React 18
    or later, which Filter Bar already requires. One default changes: if the
    focused element inside the filter dropdown is removed, focus now returns to
    the first field instead of falling to the page body.
  - Legend: `@cloudflare/component-loading` `^6.1.9` to `^7.0.7`.
  - Payment Form: `@cloudflare/component-form` `^5.0.65` to `^6.0.29`, and
    `@cloudflare/component-loading` `^6.1.9` to `^7.0.7`.

- f03aa05: Preserve legend skeleton and statistic defaults in React 19 with default parameters.
- bf8aed8: UI-11191: Remove runtime `propTypes` declarations and unused `prop-types` / `react-moment-proptypes` dependencies ahead of React 19, preserving published TypeScript declaration contracts with JSDoc prop types.
- f5ebe77: UI-11445: Remove the unused `@cloudflare/elements` dependency. Legend now renders its stat
  tooltip and title with plain HTML and Tailwind classes, and no longer ships the legacy
  styleguide `DOCUMENTATION.js`.
  - @cloudflare/intl-react@1.13.1

## 6.1.32

### Patch Changes

- Updated dependencies [18d5a61f4c7]
- Updated dependencies [32038bc53bd]
- Updated dependencies [a2ee71c37de]
- Updated dependencies [667c4f19bd1]
  - @cloudflare/intl-react@1.13.0

## 6.1.31

### Patch Changes

- Updated dependencies [0dccb6d732]
  - @cloudflare/component-button@8.5.12

## 6.1.30

### Patch Changes

- Updated dependencies [028f888926]
  - @cloudflare/component-tooltip@5.1.2

## 6.1.29

### Patch Changes

- @cloudflare/component-button@8.5.11

## 6.1.28

### Patch Changes

- Updated dependencies [8d9c4128ea]
  - @cloudflare/component-button@8.5.10

## 6.1.27

### Patch Changes

- @cloudflare/component-button@8.5.9

## 6.1.26

### Patch Changes

- @cloudflare/component-button@8.5.8

## 6.1.25

### Patch Changes

- @cloudflare/component-button@8.5.7

## 6.1.24

### Patch Changes

- @cloudflare/component-button@8.5.6

## 6.1.23

### Patch Changes

- @cloudflare/component-button@8.5.5

## 6.1.22

### Patch Changes

- @cloudflare/component-button@8.5.4

## 6.1.21

### Patch Changes

- @cloudflare/component-button@8.5.3

## 6.1.20

### Patch Changes

- @cloudflare/component-button@8.5.2

## 6.1.19

### Patch Changes

- @cloudflare/component-button@8.5.1

## 6.1.18

### Patch Changes

- Updated dependencies [1f68b52c85]
  - @cloudflare/component-button@8.5.0

## 6.1.17

### Patch Changes

- Updated dependencies [6d443c5193]
  - @cloudflare/component-button@8.4.0

## 6.1.16

### Patch Changes

- @cloudflare/component-button@8.3.15

## 6.1.15

### Patch Changes

- @cloudflare/component-button@8.3.14

## 6.1.14

### Patch Changes

- @cloudflare/component-button@8.3.13

## 6.1.13

### Patch Changes

- Updated dependencies [db8427aad9]
  - @cloudflare/component-tooltip@5.1.1

## 6.1.12

### Patch Changes

- Updated dependencies [0a4b7280c9]
- Updated dependencies [efc3f4a27d]
  - @cloudflare/component-tooltip@5.1.0

## 6.1.11

### Patch Changes

- Updated dependencies [ecfb4b3712]
  - @cloudflare/component-tooltip@5.0.0

## 6.1.10

### Patch Changes

- @cloudflare/component-button@8.3.12

## 6.1.9

### Patch Changes

- @cloudflare/component-button@8.3.11

## 6.1.8

### Patch Changes

- @cloudflare/component-button@8.3.10

## 6.1.7

### Patch Changes

- @cloudflare/component-button@8.3.9

## 6.1.6

### Patch Changes

- @cloudflare/component-button@8.3.8
- @cloudflare/component-loading@6.1.7
- @cloudflare/component-tooltip@4.7.4
- @cloudflare/elements@3.0.8

## 6.1.5

### Patch Changes

- @cloudflare/component-button@8.3.7
- @cloudflare/component-loading@6.1.6
- @cloudflare/component-tooltip@4.7.3
- @cloudflare/elements@3.0.7

## 6.1.4

### Patch Changes

- @cloudflare/component-button@8.3.6
- @cloudflare/component-loading@6.1.5
- @cloudflare/component-tooltip@4.7.2
- @cloudflare/elements@3.0.6

## 6.1.3

### Patch Changes

- @cloudflare/component-button@8.3.5

## 6.1.2

### Patch Changes

- Updated dependencies [25bc2ee144]
  - @cloudflare/component-tooltip@4.7.1

## 6.1.1

### Patch Changes

- Updated dependencies [a715507f6a]
  - @cloudflare/component-tooltip@4.7.0

## 6.1.0

### Minor Changes

- 0ee1fec7bf: Allow SlabStat to have custom tooltip hide delay
- 2d5bd954a2: Allow custom tooltip in SlabStat

### Patch Changes

- Updated dependencies [7823cdd34e]
  - @cloudflare/component-tooltip@4.6.0

## 6.0.12

### Patch Changes

- @cloudflare/component-button@8.3.4
- @cloudflare/component-loading@6.1.4
- @cloudflare/component-tooltip@4.5.1
- @cloudflare/elements@3.0.5

## 6.0.11

### Patch Changes

- Updated dependencies [48cd0bded9]
  - @cloudflare/component-button@8.3.3

## 6.0.10

### Patch Changes

- Updated dependencies [04083908a0]
  - @cloudflare/component-tooltip@4.5.0
  - @cloudflare/component-button@8.3.2

## 6.0.9

### Patch Changes

- Updated dependencies [0d66b430a2]
  - @cloudflare/elements@3.0.4
  - @cloudflare/component-button@8.3.1
  - @cloudflare/component-loading@6.1.3
  - @cloudflare/component-tooltip@4.4.1

## 6.0.8

### Patch Changes

- Updated dependencies [20e6c08c22]
  - @cloudflare/component-button@8.3.0

## 6.0.7

### Patch Changes

- @cloudflare/component-button@8.2.1

## 6.0.6

### Patch Changes

- Updated dependencies [0aee17e0c6]
  - @cloudflare/component-tooltip@4.4.0

## 6.0.5

### Patch Changes

- Updated dependencies [a956e75f72]
  - @cloudflare/component-button@8.2.0

## 6.0.4

### Patch Changes

- @cloudflare/component-button@8.1.1

## 6.0.3

### Patch Changes

- Updated dependencies [1a477091fa]
  - @cloudflare/component-button@8.1.0

## 6.0.2

### Patch Changes

- @cloudflare/component-button@8.0.2

## 6.0.1

### Patch Changes

- @cloudflare/component-button@8.0.1

## 6.0.0

### Patch Changes

- Updated dependencies [adc3d4c834]
- Updated dependencies [2061cf4285]
  - @cloudflare/component-icon@12.0.0
  - @cloudflare/component-button@8.0.0

## 5.0.31

### Patch Changes

- @cloudflare/component-button@7.0.25

## 5.0.30

### Patch Changes

- @cloudflare/component-button@7.0.24

## 5.0.29

### Patch Changes

- @cloudflare/component-button@7.0.23

## 5.0.28

### Patch Changes

- @cloudflare/component-button@7.0.22

## 5.0.27

### Patch Changes

- @cloudflare/component-button@7.0.21

## 5.0.26

### Patch Changes

- @cloudflare/component-button@7.0.20

## 5.0.25

### Patch Changes

- Updated dependencies [d3bcc5adb7]
  - @cloudflare/component-loading@6.1.2

## 5.0.24

### Patch Changes

- @cloudflare/component-button@7.0.19

## 5.0.23

### Patch Changes

- @cloudflare/component-button@7.0.18

## 5.0.22

### Patch Changes

- @cloudflare/component-button@7.0.17

## 5.0.21

### Patch Changes

- @cloudflare/component-button@7.0.16

## 5.0.20

### Patch Changes

- Updated dependencies [98dad64d3c]
  - @cloudflare/component-loading@6.1.1

## 5.0.19

### Patch Changes

- Updated dependencies [276d2a8162]
  - @cloudflare/component-loading@6.1.0

## 5.0.18

### Patch Changes

- @cloudflare/component-button@7.0.15

## 5.0.17

### Patch Changes

- @cloudflare/component-button@7.0.14

## 5.0.16

### Patch Changes

- Updated dependencies [c08dae243d]
- Updated dependencies [be29448d64]
  - @cloudflare/component-button@7.0.13

## 5.0.15

### Patch Changes

- fc30dc7110: update peer dependencies
- Updated dependencies [fc30dc7110]
  - @cloudflare/component-loading@6.0.2
  - @cloudflare/component-tooltip@4.3.2
  - @cloudflare/elements@3.0.3
  - @cloudflare/component-button@7.0.12

## 5.0.14

### Patch Changes

- Updated dependencies [52f9f28c13]
  - @cloudflare/component-tooltip@4.3.1

## 5.0.13

### Patch Changes

- Updated dependencies [c7299ac5ac]
  - @cloudflare/component-tooltip@4.3.0

## 5.0.12

### Patch Changes

- Updated dependencies [61a5dfdb30]
  - @cloudflare/component-button@7.0.11

## 5.0.11

### Patch Changes

- @cloudflare/component-button@7.0.10

## 5.0.10

### Patch Changes

- Updated dependencies [8f95dab06a]
  - @cloudflare/elements@3.0.2
  - @cloudflare/component-button@7.0.9
  - @cloudflare/component-tooltip@4.2.1
  - @cloudflare/component-loading@6.0.1

## 5.0.9

### Patch Changes

- Updated dependencies [0ad1791e8a]
  - @cloudflare/component-tooltip@4.2.0

## 5.0.8

### Patch Changes

- @cloudflare/component-button@7.0.8

## 5.0.7

### Patch Changes

- @cloudflare/component-button@7.0.7

## 5.0.6

### Patch Changes

- @cloudflare/component-button@7.0.6

## 5.0.5

### Patch Changes

- @cloudflare/component-button@7.0.5

## 5.0.4

### Patch Changes

- @cloudflare/component-button@7.0.4

## 5.0.3

### Patch Changes

- @cloudflare/component-button@7.0.3

## 5.0.2

### Patch Changes

- @cloudflare/component-button@7.0.2

## 5.0.1

### Patch Changes

- @cloudflare/component-button@7.0.1

## 5.0.0

### Patch Changes

- Updated dependencies [54ebdb53f4]
  - @cloudflare/component-icon@11.0.0
  - @cloudflare/component-button@7.0.0

## 4.0.1

### Patch Changes

- @cloudflare/component-button@6.0.2

## 4.0.0

### Major Changes

- 1b7c5ab296: Move @cloudflare/component-icon to peerDeps for all consuming packages

### Patch Changes

- Updated dependencies [1b7c5ab296]
  - @cloudflare/component-button@6.0.0
  - @cloudflare/component-icon@10.0.0

## 3.0.0

### Patch Changes

- Updated dependencies [77059b4a95]
  - @cloudflare/style-container@7.10.0
  - @cloudflare/component-button@5.0.0
  - @cloudflare/component-icon@9.0.0
  - @cloudflare/component-loading@6.0.0
  - @cloudflare/component-tooltip@4.0.0
  - @cloudflare/elements@3.0.0

## 2.0.0

### Minor Changes

- e2cf563e32: Correctly list the following packages as peer dependencies:

  - @cloudflare/style-const
  - @cloudflare/style-container
  - @cloudflare/style-provider

  These packages used to install `fela` and `react-fela` as transitive dependencies, which can cause issues if the version installed by the package is different than the version that is installed by the host application.

  To prevent this from happening, it is recommended that the host application specifies its own version of the `@cloudflare/style-*` packages.

### Patch Changes

- Updated dependencies [e2cf563e32]
  - @cloudflare/component-icon@8.0.0
  - @cloudflare/component-loading@5.0.0
  - @cloudflare/component-tooltip@3.0.0
  - @cloudflare/elements@2.0.0
  - @cloudflare/style-container@7.9.0
  - @cloudflare/component-button@4.0.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.9.111](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.110...@cloudflare/component-legend@1.9.111) (2022-07-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.110](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.109...@cloudflare/component-legend@1.9.110) (2022-07-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.109](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.108...@cloudflare/component-legend@1.9.109) (2022-07-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.108](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.107...@cloudflare/component-legend@1.9.108) (2022-07-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.107](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.106...@cloudflare/component-legend@1.9.107) (2022-07-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.106](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.105...@cloudflare/component-legend@1.9.106) (2022-07-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.105](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.104...@cloudflare/component-legend@1.9.105) (2022-07-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.104](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.103...@cloudflare/component-legend@1.9.104) (2022-07-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.103](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.102...@cloudflare/component-legend@1.9.103) (2022-07-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.102](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.101...@cloudflare/component-legend@1.9.102) (2022-07-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.101](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.100...@cloudflare/component-legend@1.9.101) (2022-06-24)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.100](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.99...@cloudflare/component-legend@1.9.100) (2022-06-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.99](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.98...@cloudflare/component-legend@1.9.99) (2022-06-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.98](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.97...@cloudflare/component-legend@1.9.98) (2022-06-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.97](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.96...@cloudflare/component-legend@1.9.97) (2022-06-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.96](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.95...@cloudflare/component-legend@1.9.96) (2022-06-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.95](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.94...@cloudflare/component-legend@1.9.95) (2022-06-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.94](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.93...@cloudflare/component-legend@1.9.94) (2022-06-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.93](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.92...@cloudflare/component-legend@1.9.93) (2022-06-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.92](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.91...@cloudflare/component-legend@1.9.92) (2022-06-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.91](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.90...@cloudflare/component-legend@1.9.91) (2022-06-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.90](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.89...@cloudflare/component-legend@1.9.90) (2022-06-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.89](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.88...@cloudflare/component-legend@1.9.89) (2022-06-07)

### Bug Fixes

- **stratus:** WC-425 Fix invocation statuses graph displaying 0 ([7e6b224](http://stash.cfops.it:7999/fe/stratus/commits/7e6b224))

## [1.9.88](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.87...@cloudflare/component-legend@1.9.88) (2022-06-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.87](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.86...@cloudflare/component-legend@1.9.87) (2022-05-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.86](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.85...@cloudflare/component-legend@1.9.86) (2022-05-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.85](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.84...@cloudflare/component-legend@1.9.85) (2022-05-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.84](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.83...@cloudflare/component-legend@1.9.84) (2022-05-24)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.83](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.82...@cloudflare/component-legend@1.9.83) (2022-05-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.82](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.81...@cloudflare/component-legend@1.9.82) (2022-05-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.81](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.80...@cloudflare/component-legend@1.9.81) (2022-05-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.80](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.79...@cloudflare/component-legend@1.9.80) (2022-05-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.79](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.78...@cloudflare/component-legend@1.9.79) (2022-05-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.78](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.77...@cloudflare/component-legend@1.9.78) (2022-05-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.77](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.76...@cloudflare/component-legend@1.9.77) (2022-05-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.76](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.75...@cloudflare/component-legend@1.9.76) (2022-05-08)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.75](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.74...@cloudflare/component-legend@1.9.75) (2022-05-05)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.74](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.73...@cloudflare/component-legend@1.9.74) (2022-05-05)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.73](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.72...@cloudflare/component-legend@1.9.73) (2022-05-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.72](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.71...@cloudflare/component-legend@1.9.72) (2022-05-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.71](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.70...@cloudflare/component-legend@1.9.71) (2022-05-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.70](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.69...@cloudflare/component-legend@1.9.70) (2022-05-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.69](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.68...@cloudflare/component-legend@1.9.69) (2022-04-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.68](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.67...@cloudflare/component-legend@1.9.68) (2022-04-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.67](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.66...@cloudflare/component-legend@1.9.67) (2022-04-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.66](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.65...@cloudflare/component-legend@1.9.66) (2022-04-25)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.65](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.64...@cloudflare/component-legend@1.9.65) (2022-04-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.64](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.63...@cloudflare/component-legend@1.9.64) (2022-04-15)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.63](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.62...@cloudflare/component-legend@1.9.63) (2022-04-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.62](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.61...@cloudflare/component-legend@1.9.62) (2022-04-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.61](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.60...@cloudflare/component-legend@1.9.61) (2022-04-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.60](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.59...@cloudflare/component-legend@1.9.60) (2022-04-06)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.59](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.58...@cloudflare/component-legend@1.9.59) (2022-04-06)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.58](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.57...@cloudflare/component-legend@1.9.58) (2022-03-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.57](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.56...@cloudflare/component-legend@1.9.57) (2022-03-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.56](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.55...@cloudflare/component-legend@1.9.56) (2022-03-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.55](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.54...@cloudflare/component-legend@1.9.55) (2022-03-28)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.54](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.53...@cloudflare/component-legend@1.9.54) (2022-03-24)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.53](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.52...@cloudflare/component-legend@1.9.53) (2022-03-24)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.52](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.51...@cloudflare/component-legend@1.9.52) (2022-03-23)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.51](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.50...@cloudflare/component-legend@1.9.51) (2022-03-23)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.50](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.49...@cloudflare/component-legend@1.9.50) (2022-03-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.49](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.48...@cloudflare/component-legend@1.9.49) (2022-03-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.48](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.47...@cloudflare/component-legend@1.9.48) (2022-03-18)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.47](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.46...@cloudflare/component-legend@1.9.47) (2022-03-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.46](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.45...@cloudflare/component-legend@1.9.46) (2022-03-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.45](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.44...@cloudflare/component-legend@1.9.45) (2022-03-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.44](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.43...@cloudflare/component-legend@1.9.44) (2022-03-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.43](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.42...@cloudflare/component-legend@1.9.43) (2022-03-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.42](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.41...@cloudflare/component-legend@1.9.42) (2022-03-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.41](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.40...@cloudflare/component-legend@1.9.41) (2022-03-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.40](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.39...@cloudflare/component-legend@1.9.40) (2022-03-08)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.39](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.38...@cloudflare/component-legend@1.9.39) (2022-03-08)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.38](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.37...@cloudflare/component-legend@1.9.38) (2022-03-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.37](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.36...@cloudflare/component-legend@1.9.37) (2022-03-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.36](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.35...@cloudflare/component-legend@1.9.36) (2022-03-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.35](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.34...@cloudflare/component-legend@1.9.35) (2022-03-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.34](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.33...@cloudflare/component-legend@1.9.34) (2022-02-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.33](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.32...@cloudflare/component-legend@1.9.33) (2022-02-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.32](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.31...@cloudflare/component-legend@1.9.32) (2022-02-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.31](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.30...@cloudflare/component-legend@1.9.31) (2022-02-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.30](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.29...@cloudflare/component-legend@1.9.30) (2022-02-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.29](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.28...@cloudflare/component-legend@1.9.29) (2022-02-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.28](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.27...@cloudflare/component-legend@1.9.28) (2022-02-08)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.27](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.26...@cloudflare/component-legend@1.9.27) (2022-02-08)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.26](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.25...@cloudflare/component-legend@1.9.26) (2022-02-08)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.25](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.24...@cloudflare/component-legend@1.9.25) (2022-02-05)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.24](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.23...@cloudflare/component-legend@1.9.24) (2022-02-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.22...@cloudflare/component-legend@1.9.23) (2022-02-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.20...@cloudflare/component-legend@1.9.22) (2022-01-25)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.19...@cloudflare/component-legend@1.9.20) (2022-01-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.18...@cloudflare/component-legend@1.9.19) (2022-01-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.17...@cloudflare/component-legend@1.9.18) (2022-01-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.16...@cloudflare/component-legend@1.9.17) (2022-01-06)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.15...@cloudflare/component-legend@1.9.16) (2021-12-28)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.14...@cloudflare/component-legend@1.9.15) (2021-12-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.13...@cloudflare/component-legend@1.9.14) (2021-12-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.11...@cloudflare/component-legend@1.9.13) (2021-12-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.11...@cloudflare/component-legend@1.9.12) (2021-12-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.10...@cloudflare/component-legend@1.9.11) (2021-12-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.9...@cloudflare/component-legend@1.9.10) (2021-12-08)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.8...@cloudflare/component-legend@1.9.9) (2021-12-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.7...@cloudflare/component-legend@1.9.8) (2021-12-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.6...@cloudflare/component-legend@1.9.7) (2021-12-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.5...@cloudflare/component-legend@1.9.6) (2021-12-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.4...@cloudflare/component-legend@1.9.5) (2021-12-06)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.3...@cloudflare/component-legend@1.9.4) (2021-12-06)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.2...@cloudflare/component-legend@1.9.3) (2021-12-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.1...@cloudflare/component-legend@1.9.2) (2021-11-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.9.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.9.0...@cloudflare/component-legend@1.9.1) (2021-11-30)

**Note:** Version bump only for package @cloudflare/component-legend

# [1.9.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.236...@cloudflare/component-legend@1.9.0) (2021-11-29)

### Features

- **stratus:** EW-5929 Create substat field on SlabStat ([52f3acb](http://stash.cfops.it:7999/fe/stratus/commits/52f3acb))
- **stratus:** EW-5929 Integrate percentage view for chart legend ([7fecfd9](http://stash.cfops.it:7999/fe/stratus/commits/7fecfd9))

## [1.8.236](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.235...@cloudflare/component-legend@1.8.236) (2021-11-23)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.235](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.234...@cloudflare/component-legend@1.8.235) (2021-11-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.234](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.233...@cloudflare/component-legend@1.8.234) (2021-11-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.233](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.232...@cloudflare/component-legend@1.8.233) (2021-11-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.232](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.231...@cloudflare/component-legend@1.8.232) (2021-11-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.231](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.230...@cloudflare/component-legend@1.8.231) (2021-11-15)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.230](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.229...@cloudflare/component-legend@1.8.230) (2021-11-05)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.229](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.228...@cloudflare/component-legend@1.8.229) (2021-11-05)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.228](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.227...@cloudflare/component-legend@1.8.228) (2021-11-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.227](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.226...@cloudflare/component-legend@1.8.227) (2021-11-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.226](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.225...@cloudflare/component-legend@1.8.226) (2021-11-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.225](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.224...@cloudflare/component-legend@1.8.225) (2021-11-02)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.224](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.223...@cloudflare/component-legend@1.8.224) (2021-11-02)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.223](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.222...@cloudflare/component-legend@1.8.223) (2021-11-02)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.222](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.221...@cloudflare/component-legend@1.8.222) (2021-11-02)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.221](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.220...@cloudflare/component-legend@1.8.221) (2021-11-02)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.220](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.219...@cloudflare/component-legend@1.8.220) (2021-11-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.219](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.216...@cloudflare/component-legend@1.8.219) (2021-10-28)

### Bug Fixes

- **stratus:** UI-000: Ran yarn run v1.18.0 ([54f1c7e](http://stash.cfops.it:7999/fe/stratus/commits/54f1c7e))

## [1.8.216](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.215...@cloudflare/component-legend@1.8.216) (2021-10-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.215](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.214...@cloudflare/component-legend@1.8.215) (2021-10-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.214](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.213...@cloudflare/component-legend@1.8.214) (2021-10-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.213](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.212...@cloudflare/component-legend@1.8.213) (2021-09-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.212](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.211...@cloudflare/component-legend@1.8.212) (2021-09-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.211](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.210...@cloudflare/component-legend@1.8.211) (2021-09-28)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.210](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.209...@cloudflare/component-legend@1.8.210) (2021-09-28)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.209](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.208...@cloudflare/component-legend@1.8.209) (2021-09-24)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.208](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.207...@cloudflare/component-legend@1.8.208) (2021-09-23)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.207](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.206...@cloudflare/component-legend@1.8.207) (2021-09-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.206](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.205...@cloudflare/component-legend@1.8.206) (2021-09-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.205](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.204...@cloudflare/component-legend@1.8.205) (2021-09-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.204](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.203...@cloudflare/component-legend@1.8.204) (2021-09-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.203](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.202...@cloudflare/component-legend@1.8.203) (2021-09-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.202](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.201...@cloudflare/component-legend@1.8.202) (2021-09-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.201](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.199...@cloudflare/component-legend@1.8.201) (2021-09-15)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.199](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.198...@cloudflare/component-legend@1.8.199) (2021-08-25)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.198](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.197...@cloudflare/component-legend@1.8.198) (2021-08-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.197](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.196...@cloudflare/component-legend@1.8.197) (2021-08-18)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.196](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.194...@cloudflare/component-legend@1.8.196) (2021-08-18)

### Bug Fixes

- **stratus:** UI-4574: fix npm packages ([497727f](http://stash.cfops.it:7999/fe/stratus/commits/497727f))

## [1.8.194](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.193...@cloudflare/component-legend@1.8.194) (2021-08-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.193](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.192...@cloudflare/component-legend@1.8.193) (2021-08-06)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.192](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.190...@cloudflare/component-legend@1.8.192) (2021-07-27)

### Bug Fixes

- **stratus:** UI-4462: yarn update-package-with-wrong-version ([6c39f3e](http://stash.cfops.it:7999/fe/stratus/commits/6c39f3e))

## [1.8.190](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.189...@cloudflare/component-legend@1.8.190) (2021-07-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.189](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.188...@cloudflare/component-legend@1.8.189) (2021-07-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.188](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.187...@cloudflare/component-legend@1.8.188) (2021-07-08)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.187](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.186...@cloudflare/component-legend@1.8.187) (2021-07-08)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.186](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.185...@cloudflare/component-legend@1.8.186) (2021-07-08)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.185](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.184...@cloudflare/component-legend@1.8.185) (2021-06-24)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.184](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.183...@cloudflare/component-legend@1.8.184) (2021-06-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.183](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.182...@cloudflare/component-legend@1.8.183) (2021-06-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.182](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.181...@cloudflare/component-legend@1.8.182) (2021-06-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.181](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.180...@cloudflare/component-legend@1.8.181) (2021-06-15)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.180](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.179...@cloudflare/component-legend@1.8.180) (2021-06-15)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.179](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.178...@cloudflare/component-legend@1.8.179) (2021-06-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.178](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.177...@cloudflare/component-legend@1.8.178) (2021-06-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.177](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.176...@cloudflare/component-legend@1.8.177) (2021-06-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.176](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.175...@cloudflare/component-legend@1.8.176) (2021-06-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.175](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.174...@cloudflare/component-legend@1.8.175) (2021-06-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.174](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.173...@cloudflare/component-legend@1.8.174) (2021-06-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.173](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.172...@cloudflare/component-legend@1.8.173) (2021-06-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.172](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.169...@cloudflare/component-legend@1.8.172) (2021-05-28)

### Bug Fixes

- **stratus:** UI-4337: Ran `yarn update-packages-with-wrong-version` ([1b5c822](http://stash.cfops.it:7999/fe/stratus/commits/1b5c822))
- **stratus:** UI-4337: Ran `yarn update-packages-with-wrong-version` ([691550e](http://stash.cfops.it:7999/fe/stratus/commits/691550e))

## [1.8.169](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.168...@cloudflare/component-legend@1.8.169) (2021-05-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.168](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.167...@cloudflare/component-legend@1.8.168) (2021-05-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.167](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.166...@cloudflare/component-legend@1.8.167) (2021-04-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.166](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.165...@cloudflare/component-legend@1.8.166) (2021-04-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.165](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.164...@cloudflare/component-legend@1.8.165) (2021-04-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.164](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.163...@cloudflare/component-legend@1.8.164) (2021-04-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.163](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.162...@cloudflare/component-legend@1.8.163) (2021-04-23)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.162](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.161...@cloudflare/component-legend@1.8.162) (2021-04-23)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.161](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.160...@cloudflare/component-legend@1.8.161) (2021-04-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.160](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.159...@cloudflare/component-legend@1.8.160) (2021-04-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.159](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.158...@cloudflare/component-legend@1.8.159) (2021-04-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.158](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.157...@cloudflare/component-legend@1.8.158) (2021-04-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.157](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.155...@cloudflare/component-legend@1.8.157) (2021-04-15)

### Bug Fixes

- **stratus:** UI-4238: Ran `yarn update-packages-with-wrong-version` ([baccb6f](http://stash.cfops.it:7999/fe/stratus/commits/baccb6f))

## [1.8.155](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.154...@cloudflare/component-legend@1.8.155) (2021-04-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.154](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.153...@cloudflare/component-legend@1.8.154) (2021-04-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.153](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.152...@cloudflare/component-legend@1.8.153) (2021-04-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.152](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.151...@cloudflare/component-legend@1.8.152) (2021-03-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.151](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.150...@cloudflare/component-legend@1.8.151) (2021-03-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.150](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.149...@cloudflare/component-legend@1.8.150) (2021-03-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.149](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.148...@cloudflare/component-legend@1.8.149) (2021-03-23)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.148](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.147...@cloudflare/component-legend@1.8.148) (2021-03-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.147](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.146...@cloudflare/component-legend@1.8.147) (2021-03-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.146](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.145...@cloudflare/component-legend@1.8.146) (2021-03-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.145](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.144...@cloudflare/component-legend@1.8.145) (2021-03-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.144](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.143...@cloudflare/component-legend@1.8.144) (2021-03-15)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.143](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.142...@cloudflare/component-legend@1.8.143) (2021-03-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.142](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.141...@cloudflare/component-legend@1.8.142) (2021-03-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.141](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.140...@cloudflare/component-legend@1.8.141) (2021-03-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.140](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.139...@cloudflare/component-legend@1.8.140) (2021-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.139](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.138...@cloudflare/component-legend@1.8.139) (2021-03-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.138](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.137...@cloudflare/component-legend@1.8.138) (2021-03-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.137](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.136...@cloudflare/component-legend@1.8.137) (2021-03-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.136](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.135...@cloudflare/component-legend@1.8.136) (2021-03-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.135](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.134...@cloudflare/component-legend@1.8.135) (2021-03-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.134](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.133...@cloudflare/component-legend@1.8.134) (2021-02-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.133](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.132...@cloudflare/component-legend@1.8.133) (2021-02-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.132](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.131...@cloudflare/component-legend@1.8.132) (2021-02-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.131](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.130...@cloudflare/component-legend@1.8.131) (2021-01-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.130](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.129...@cloudflare/component-legend@1.8.130) (2021-01-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.129](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.128...@cloudflare/component-legend@1.8.129) (2021-01-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.128](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.127...@cloudflare/component-legend@1.8.128) (2021-01-18)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.127](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.126...@cloudflare/component-legend@1.8.127) (2021-01-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.126](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.125...@cloudflare/component-legend@1.8.126) (2021-01-06)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.125](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.124...@cloudflare/component-legend@1.8.125) (2021-01-05)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.124](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.123...@cloudflare/component-legend@1.8.124) (2020-12-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.123](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.122...@cloudflare/component-legend@1.8.123) (2020-12-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.122](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.121...@cloudflare/component-legend@1.8.122) (2020-12-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.121](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.120...@cloudflare/component-legend@1.8.121) (2020-12-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.120](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.119...@cloudflare/component-legend@1.8.120) (2020-12-15)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.119](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.118...@cloudflare/component-legend@1.8.119) (2020-12-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.118](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.117...@cloudflare/component-legend@1.8.118) (2020-12-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.117](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.116...@cloudflare/component-legend@1.8.117) (2020-12-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.116](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.115...@cloudflare/component-legend@1.8.116) (2020-12-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.115](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.114...@cloudflare/component-legend@1.8.115) (2020-12-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.114](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.113...@cloudflare/component-legend@1.8.114) (2020-12-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.113](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.112...@cloudflare/component-legend@1.8.113) (2020-12-02)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.112](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.111...@cloudflare/component-legend@1.8.112) (2020-12-02)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.111](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.110...@cloudflare/component-legend@1.8.111) (2020-11-23)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.110](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.109...@cloudflare/component-legend@1.8.110) (2020-11-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.109](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.108...@cloudflare/component-legend@1.8.109) (2020-11-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.108](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.107...@cloudflare/component-legend@1.8.108) (2020-11-18)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.107](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.106...@cloudflare/component-legend@1.8.107) (2020-11-18)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.106](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.105...@cloudflare/component-legend@1.8.106) (2020-11-18)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.105](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.104...@cloudflare/component-legend@1.8.105) (2020-11-18)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.104](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.103...@cloudflare/component-legend@1.8.104) (2020-11-08)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.103](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.102...@cloudflare/component-legend@1.8.103) (2020-10-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.102](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.101...@cloudflare/component-legend@1.8.102) (2020-10-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.101](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.100...@cloudflare/component-legend@1.8.101) (2020-10-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.100](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.99...@cloudflare/component-legend@1.8.100) (2020-10-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.99](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.98...@cloudflare/component-legend@1.8.99) (2020-10-23)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.98](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.97...@cloudflare/component-legend@1.8.98) (2020-10-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.97](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.96...@cloudflare/component-legend@1.8.97) (2020-10-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.96](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.95...@cloudflare/component-legend@1.8.96) (2020-10-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.95](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.94...@cloudflare/component-legend@1.8.95) (2020-10-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.94](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.93...@cloudflare/component-legend@1.8.94) (2020-09-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.93](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.92...@cloudflare/component-legend@1.8.93) (2020-09-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.92](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.91...@cloudflare/component-legend@1.8.92) (2020-09-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.91](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.90...@cloudflare/component-legend@1.8.91) (2020-09-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.90](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.89...@cloudflare/component-legend@1.8.90) (2020-09-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.89](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.88...@cloudflare/component-legend@1.8.89) (2020-09-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.88](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.87...@cloudflare/component-legend@1.8.88) (2020-09-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.87](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.86...@cloudflare/component-legend@1.8.87) (2020-08-24)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.86](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.85...@cloudflare/component-legend@1.8.86) (2020-08-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.85](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.84...@cloudflare/component-legend@1.8.85) (2020-08-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.84](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.83...@cloudflare/component-legend@1.8.84) (2020-08-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.83](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.82...@cloudflare/component-legend@1.8.83) (2020-08-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.82](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.81...@cloudflare/component-legend@1.8.82) (2020-08-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.81](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.80...@cloudflare/component-legend@1.8.81) (2020-08-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.80](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.78...@cloudflare/component-legend@1.8.80) (2020-08-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.78](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.77...@cloudflare/component-legend@1.8.78) (2020-08-06)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.77](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.76...@cloudflare/component-legend@1.8.77) (2020-08-05)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.76](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.75...@cloudflare/component-legend@1.8.76) (2020-08-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.75](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.74...@cloudflare/component-legend@1.8.75) (2020-08-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.74](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.73...@cloudflare/component-legend@1.8.74) (2020-07-31)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.73](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.72...@cloudflare/component-legend@1.8.73) (2020-07-31)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.72](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.71...@cloudflare/component-legend@1.8.72) (2020-07-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.71](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.70...@cloudflare/component-legend@1.8.71) (2020-07-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.70](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.69...@cloudflare/component-legend@1.8.70) (2020-07-28)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.69](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.68...@cloudflare/component-legend@1.8.69) (2020-07-28)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.68](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.67...@cloudflare/component-legend@1.8.68) (2020-07-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.67](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.66...@cloudflare/component-legend@1.8.67) (2020-07-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.66](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.65...@cloudflare/component-legend@1.8.66) (2020-07-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.65](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.64...@cloudflare/component-legend@1.8.65) (2020-07-24)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.64](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.63...@cloudflare/component-legend@1.8.64) (2020-07-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.63](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.62...@cloudflare/component-legend@1.8.63) (2020-07-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.62](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.61...@cloudflare/component-legend@1.8.62) (2020-07-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.61](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.60...@cloudflare/component-legend@1.8.61) (2020-07-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.60](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.59...@cloudflare/component-legend@1.8.60) (2020-07-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.59](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.58...@cloudflare/component-legend@1.8.59) (2020-07-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.58](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.57...@cloudflare/component-legend@1.8.58) (2020-07-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.57](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.56...@cloudflare/component-legend@1.8.57) (2020-07-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.56](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.55...@cloudflare/component-legend@1.8.56) (2020-07-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.55](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.54...@cloudflare/component-legend@1.8.55) (2020-07-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.54](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.53...@cloudflare/component-legend@1.8.54) (2020-07-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.53](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.52...@cloudflare/component-legend@1.8.53) (2020-07-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.52](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.51...@cloudflare/component-legend@1.8.52) (2020-07-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.51](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.50...@cloudflare/component-legend@1.8.51) (2020-07-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.50](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.49...@cloudflare/component-legend@1.8.50) (2020-07-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.49](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.48...@cloudflare/component-legend@1.8.49) (2020-07-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.48](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.47...@cloudflare/component-legend@1.8.48) (2020-07-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.47](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.46...@cloudflare/component-legend@1.8.47) (2020-06-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.46](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.45...@cloudflare/component-legend@1.8.46) (2020-06-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.45](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.44...@cloudflare/component-legend@1.8.45) (2020-06-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.44](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.43...@cloudflare/component-legend@1.8.44) (2020-06-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.43](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.42...@cloudflare/component-legend@1.8.43) (2020-06-23)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.42](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.41...@cloudflare/component-legend@1.8.42) (2020-06-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.41](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.40...@cloudflare/component-legend@1.8.41) (2020-06-15)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.40](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.39...@cloudflare/component-legend@1.8.40) (2020-06-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.39](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.38...@cloudflare/component-legend@1.8.39) (2020-06-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.38](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.37...@cloudflare/component-legend@1.8.38) (2020-06-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.37](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.36...@cloudflare/component-legend@1.8.37) (2020-06-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.36](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.35...@cloudflare/component-legend@1.8.36) (2020-06-02)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.35](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.34...@cloudflare/component-legend@1.8.35) (2020-06-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.34](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.33...@cloudflare/component-legend@1.8.34) (2020-05-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.33](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.32...@cloudflare/component-legend@1.8.33) (2020-05-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.32](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.31...@cloudflare/component-legend@1.8.32) (2020-05-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.31](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.30...@cloudflare/component-legend@1.8.31) (2020-05-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.30](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.29...@cloudflare/component-legend@1.8.30) (2020-05-28)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.29](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.28...@cloudflare/component-legend@1.8.29) (2020-05-28)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.28](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.27...@cloudflare/component-legend@1.8.28) (2020-05-28)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.27](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.26...@cloudflare/component-legend@1.8.27) (2020-05-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.26](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.25...@cloudflare/component-legend@1.8.26) (2020-05-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.25](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.24...@cloudflare/component-legend@1.8.25) (2020-05-15)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.24](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.23...@cloudflare/component-legend@1.8.24) (2020-05-15)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.22...@cloudflare/component-legend@1.8.23) (2020-05-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.21...@cloudflare/component-legend@1.8.22) (2020-05-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.20...@cloudflare/component-legend@1.8.21) (2020-05-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.19...@cloudflare/component-legend@1.8.20) (2020-05-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.18...@cloudflare/component-legend@1.8.19) (2020-05-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.17...@cloudflare/component-legend@1.8.18) (2020-05-05)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.16...@cloudflare/component-legend@1.8.17) (2020-04-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.14...@cloudflare/component-legend@1.8.16) (2020-04-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.12...@cloudflare/component-legend@1.8.14) (2020-04-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.11...@cloudflare/component-legend@1.8.12) (2020-04-25)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.10...@cloudflare/component-legend@1.8.11) (2020-04-24)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.9...@cloudflare/component-legend@1.8.10) (2020-04-24)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.8...@cloudflare/component-legend@1.8.9) (2020-04-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.7...@cloudflare/component-legend@1.8.8) (2020-04-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.6...@cloudflare/component-legend@1.8.7) (2020-04-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.5...@cloudflare/component-legend@1.8.6) (2020-04-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.4...@cloudflare/component-legend@1.8.5) (2020-04-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.3...@cloudflare/component-legend@1.8.4) (2020-04-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.2...@cloudflare/component-legend@1.8.3) (2020-04-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.1...@cloudflare/component-legend@1.8.2) (2020-04-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.8.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.8.0...@cloudflare/component-legend@1.8.1) (2020-04-13)

**Note:** Version bump only for package @cloudflare/component-legend

# [1.8.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.7.4...@cloudflare/component-legend@1.8.0) (2020-04-09)

### Features

- **component-legend:** LOUI-1079 Make tooltips lighter gray ([7b5a779](http://stash.cfops.it:7999/fe/stratus/commits/7b5a779))

## [1.7.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.7.3...@cloudflare/component-legend@1.7.4) (2020-04-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.7.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.7.2...@cloudflare/component-legend@1.7.3) (2020-04-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.7.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.7.1...@cloudflare/component-legend@1.7.2) (2020-04-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.7.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.7.0...@cloudflare/component-legend@1.7.1) (2020-04-06)

**Note:** Version bump only for package @cloudflare/component-legend

# [1.7.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.107...@cloudflare/component-legend@1.7.0) (2020-04-06)

### Features

- **component-legend:** LOUI-1079 Allow slab stats to have tooltip info ([75b6ac6](http://stash.cfops.it:7999/fe/stratus/commits/75b6ac6))

## [1.6.107](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.105...@cloudflare/component-legend@1.6.107) (2020-04-04)

### Bug Fixes

- **stratus:** UI-3344: Run `yarn update-package-with-wrong-version` cmd ([c85f943](http://stash.cfops.it:7999/fe/stratus/commits/c85f943))

## [1.6.105](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.104...@cloudflare/component-legend@1.6.105) (2020-03-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.104](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.103...@cloudflare/component-legend@1.6.104) (2020-03-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.103](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.102...@cloudflare/component-legend@1.6.103) (2020-03-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.102](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.101...@cloudflare/component-legend@1.6.102) (2020-03-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.101](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.100...@cloudflare/component-legend@1.6.101) (2020-03-23)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.100](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.99...@cloudflare/component-legend@1.6.100) (2020-03-23)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.99](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.98...@cloudflare/component-legend@1.6.99) (2020-03-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.98](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.97...@cloudflare/component-legend@1.6.98) (2020-03-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.97](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.96...@cloudflare/component-legend@1.6.97) (2020-03-18)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.96](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.95...@cloudflare/component-legend@1.6.96) (2020-03-18)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.95](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.94...@cloudflare/component-legend@1.6.95) (2020-03-18)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.94](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.93...@cloudflare/component-legend@1.6.94) (2020-03-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.93](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.88...@cloudflare/component-legend@1.6.93) (2020-03-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.92](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.88...@cloudflare/component-legend@1.6.92) (2020-03-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.91](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.88...@cloudflare/component-legend@1.6.91) (2020-03-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.90](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.88...@cloudflare/component-legend@1.6.90) (2020-03-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.89](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.88...@cloudflare/component-legend@1.6.89) (2020-03-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.88](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.87...@cloudflare/component-legend@1.6.88) (2020-03-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.87](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.86...@cloudflare/component-legend@1.6.87) (2020-03-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.86](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.85...@cloudflare/component-legend@1.6.86) (2020-03-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.85](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.85) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.84](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.84) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.83](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.83) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.82](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.82) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.81](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.81) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.80](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.80) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.79](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.79) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.78](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.78) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.77](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.77) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.76](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.76) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.75](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.75) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.74](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.74) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.73](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.73) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.72](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.72) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.71](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.71) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.70](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.69...@cloudflare/component-legend@1.6.70) (2020-03-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.69](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.68...@cloudflare/component-legend@1.6.69) (2020-03-05)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.68](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.67...@cloudflare/component-legend@1.6.68) (2020-03-05)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.67](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.66...@cloudflare/component-legend@1.6.67) (2020-03-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.66](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.65...@cloudflare/component-legend@1.6.66) (2020-03-02)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.65](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.64...@cloudflare/component-legend@1.6.65) (2020-02-25)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.64](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.63...@cloudflare/component-legend@1.6.64) (2020-02-24)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.63](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.62...@cloudflare/component-legend@1.6.63) (2020-02-24)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.62](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.61...@cloudflare/component-legend@1.6.62) (2020-02-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.61](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.60...@cloudflare/component-legend@1.6.61) (2020-02-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.60](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.59...@cloudflare/component-legend@1.6.60) (2020-02-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.59](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.58...@cloudflare/component-legend@1.6.59) (2020-02-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.58](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.57...@cloudflare/component-legend@1.6.58) (2020-02-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.57](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.56...@cloudflare/component-legend@1.6.57) (2020-02-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.56](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.55...@cloudflare/component-legend@1.6.56) (2020-02-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.55](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.54...@cloudflare/component-legend@1.6.55) (2020-02-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.54](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.53...@cloudflare/component-legend@1.6.54) (2020-02-14)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.53](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.51...@cloudflare/component-legend@1.6.53) (2020-02-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.51](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.50...@cloudflare/component-legend@1.6.51) (2020-02-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.50](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.49...@cloudflare/component-legend@1.6.50) (2020-02-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.49](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.48...@cloudflare/component-legend@1.6.49) (2020-02-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.48](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.47...@cloudflare/component-legend@1.6.48) (2020-02-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.47](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.46...@cloudflare/component-legend@1.6.47) (2020-02-05)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.46](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.45...@cloudflare/component-legend@1.6.46) (2020-02-05)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.45](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.44...@cloudflare/component-legend@1.6.45) (2020-02-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.44](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.42...@cloudflare/component-legend@1.6.44) (2020-02-02)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.43](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.42...@cloudflare/component-legend@1.6.43) (2020-02-02)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.42](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.41...@cloudflare/component-legend@1.6.42) (2020-01-31)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.41](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.40...@cloudflare/component-legend@1.6.41) (2020-01-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.40](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.39...@cloudflare/component-legend@1.6.40) (2020-01-29)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.39](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.37...@cloudflare/component-legend@1.6.39) (2020-01-28)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.38](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.37...@cloudflare/component-legend@1.6.38) (2020-01-28)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.37](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.36...@cloudflare/component-legend@1.6.37) (2020-01-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.36](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.35...@cloudflare/component-legend@1.6.36) (2020-01-15)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.35](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.34...@cloudflare/component-legend@1.6.35) (2020-01-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.34](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.32...@cloudflare/component-legend@1.6.34) (2020-01-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.33](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.32...@cloudflare/component-legend@1.6.33) (2020-01-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.32](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.31...@cloudflare/component-legend@1.6.32) (2020-01-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.31](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.30...@cloudflare/component-legend@1.6.31) (2020-01-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.30](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.29...@cloudflare/component-legend@1.6.30) (2020-01-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.29](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.28...@cloudflare/component-legend@1.6.29) (2020-01-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.28](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.27...@cloudflare/component-legend@1.6.28) (2020-01-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.27](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.26...@cloudflare/component-legend@1.6.27) (2020-01-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.26](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.25...@cloudflare/component-legend@1.6.26) (2020-01-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.25](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.24...@cloudflare/component-legend@1.6.25) (2020-01-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.24](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.23...@cloudflare/component-legend@1.6.24) (2020-01-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.22...@cloudflare/component-legend@1.6.23) (2020-01-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.21...@cloudflare/component-legend@1.6.22) (2020-01-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.20...@cloudflare/component-legend@1.6.21) (2020-01-08)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.19...@cloudflare/component-legend@1.6.20) (2020-01-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.18...@cloudflare/component-legend@1.6.19) (2020-01-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.17...@cloudflare/component-legend@1.6.18) (2019-12-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.16...@cloudflare/component-legend@1.6.17) (2019-12-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.15...@cloudflare/component-legend@1.6.16) (2019-12-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.14...@cloudflare/component-legend@1.6.15) (2019-12-18)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.12...@cloudflare/component-legend@1.6.14) (2019-12-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.12...@cloudflare/component-legend@1.6.13) (2019-12-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.11...@cloudflare/component-legend@1.6.12) (2019-12-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.10...@cloudflare/component-legend@1.6.11) (2019-12-15)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.9...@cloudflare/component-legend@1.6.10) (2019-12-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.8...@cloudflare/component-legend@1.6.9) (2019-12-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.7...@cloudflare/component-legend@1.6.8) (2019-12-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.6...@cloudflare/component-legend@1.6.7) (2019-12-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.5...@cloudflare/component-legend@1.6.6) (2019-12-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.4...@cloudflare/component-legend@1.6.5) (2019-12-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.3...@cloudflare/component-legend@1.6.4) (2019-12-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.1...@cloudflare/component-legend@1.6.3) (2019-12-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.1...@cloudflare/component-legend@1.6.2) (2019-12-07)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.6.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.6.0...@cloudflare/component-legend@1.6.1) (2019-12-06)

**Note:** Version bump only for package @cloudflare/component-legend

# [1.6.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.25...@cloudflare/component-legend@1.6.0) (2019-12-05)

### Features

- **component-legend:** UI-3003 Update styles to allow for multi row leg ([2fd69f4](http://stash.cfops.it:7999/fe/stratus/commits/2fd69f4))
- **component-legend:** UI-3003 Use [@suppports](http://stash.cfops.it:7999/suppports) syntax for preogressive g ([a1d3963](http://stash.cfops.it:7999/fe/stratus/commits/a1d3963))
- **component-legend:** UI-3003 Use grid 6 col fallback for ie11 ([fbd94dd](http://stash.cfops.it:7999/fe/stratus/commits/fbd94dd))

# [1.5.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.25...@cloudflare/component-legend@1.5.0) (2019-12-03)

### Features

- **component-legend:** UI-3003 Update styles to allow for multi row leg ([2fd69f4](http://stash.cfops.it:7999/fe/stratus/commits/2fd69f4))
- **component-legend:** UI-3003 Use [@suppports](http://stash.cfops.it:7999/suppports) syntax for preogressive g ([a1d3963](http://stash.cfops.it:7999/fe/stratus/commits/a1d3963))
- **component-legend:** UI-3003 Use grid 6 col fallback for ie11 ([fbd94dd](http://stash.cfops.it:7999/fe/stratus/commits/fbd94dd))

## [1.4.25](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.23...@cloudflare/component-legend@1.4.25) (2019-11-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.24](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.23...@cloudflare/component-legend@1.4.24) (2019-11-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.21...@cloudflare/component-legend@1.4.23) (2019-11-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.21...@cloudflare/component-legend@1.4.22) (2019-11-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.20...@cloudflare/component-legend@1.4.21) (2019-11-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.19...@cloudflare/component-legend@1.4.20) (2019-11-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.18...@cloudflare/component-legend@1.4.19) (2019-11-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.16...@cloudflare/component-legend@1.4.18) (2019-11-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.16...@cloudflare/component-legend@1.4.17) (2019-11-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.15...@cloudflare/component-legend@1.4.16) (2019-11-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.14...@cloudflare/component-legend@1.4.15) (2019-11-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.13...@cloudflare/component-legend@1.4.14) (2019-11-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.12...@cloudflare/component-legend@1.4.13) (2019-11-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.11...@cloudflare/component-legend@1.4.12) (2019-11-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.9...@cloudflare/component-legend@1.4.11) (2019-11-13)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.9...@cloudflare/component-legend@1.4.10) (2019-11-12)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.8...@cloudflare/component-legend@1.4.9) (2019-10-26)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.7...@cloudflare/component-legend@1.4.8) (2019-10-25)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.5...@cloudflare/component-legend@1.4.7) (2019-10-25)

### Bug Fixes

- **stratus:** UI-2859: bump all package versions ([4cb3c90](http://stash.cfops.it:7999/fe/stratus/commits/4cb3c90))
- **stratus:** UI-2859: bump all package versions ([6db21c2](http://stash.cfops.it:7999/fe/stratus/commits/6db21c2))

## [1.4.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.5...@cloudflare/component-legend@1.4.6) (2019-10-25)

### Bug Fixes

- **stratus:** UI-2859: bump all package versions ([4cb3c90](http://stash.cfops.it:7999/fe/stratus/commits/4cb3c90))
- **stratus:** UI-2859: bump all package versions ([6db21c2](http://stash.cfops.it:7999/fe/stratus/commits/6db21c2))

## [1.4.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.4...@cloudflare/component-legend@1.4.5) (2019-10-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.3...@cloudflare/component-legend@1.4.4) (2019-10-01)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.2...@cloudflare/component-legend@1.4.3) (2019-09-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.1...@cloudflare/component-legend@1.4.2) (2019-09-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.4.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.4.0...@cloudflare/component-legend@1.4.1) (2019-09-30)

**Note:** Version bump only for package @cloudflare/component-legend

# [1.4.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.3.3...@cloudflare/component-legend@1.4.0) (2019-09-30)

### Features

- **component-legend:** UI-2763 Update docs and refactor to use js rathe ([bcf4c0b](http://stash.cfops.it:7999/fe/stratus/commits/bcf4c0b))

## [1.3.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.3.2...@cloudflare/component-legend@1.3.3) (2019-09-30)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.3.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.3.1...@cloudflare/component-legend@1.3.2) (2019-09-25)

### Bug Fixes

- **stratus:** UI-2752 Fix component related bugs ([e3eef92](http://stash.cfops.it:7999/fe/stratus/commits/e3eef92))

## [1.3.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.3.0...@cloudflare/component-legend@1.3.1) (2019-09-25)

**Note:** Version bump only for package @cloudflare/component-legend

# [1.3.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.2.2...@cloudflare/component-legend@1.3.0) (2019-09-24)

### Bug Fixes

- **component-legend:** UI-2744 Update docs and use div instead of P ([04bed22](http://stash.cfops.it:7999/fe/stratus/commits/04bed22))

### Features

- **component-legend:** UI-2744 Add docs for componewnt-legend ([8ab7d30](http://stash.cfops.it:7999/fe/stratus/commits/8ab7d30))
- **stratus:** UI-2744 Remove default padding on Skeleton Block and add ([c8c690e](http://stash.cfops.it:7999/fe/stratus/commits/c8c690e))

## [1.2.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.2.1...@cloudflare/component-legend@1.2.2) (2019-09-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.2.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.2.0...@cloudflare/component-legend@1.2.1) (2019-09-19)

**Note:** Version bump only for package @cloudflare/component-legend

# [1.2.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.23...@cloudflare/component-legend@1.2.0) (2019-09-19)

### Features

- **app-styleguide:** UI-2292: legend and stat examples ([aecc2b2](http://stash.cfops.it:7999/fe/stratus/commits/aecc2b2))

## [1.1.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.22...@cloudflare/component-legend@1.1.23) (2019-09-18)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.21...@cloudflare/component-legend@1.1.22) (2019-09-17)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.20...@cloudflare/component-legend@1.1.21) (2019-09-16)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.19...@cloudflare/component-legend@1.1.20) (2019-09-11)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.18...@cloudflare/component-legend@1.1.19) (2019-09-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.17...@cloudflare/component-legend@1.1.18) (2019-09-10)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.16...@cloudflare/component-legend@1.1.17) (2019-09-09)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.15...@cloudflare/component-legend@1.1.16) (2019-09-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.14...@cloudflare/component-legend@1.1.15) (2019-09-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.13...@cloudflare/component-legend@1.1.14) (2019-09-04)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.12...@cloudflare/component-legend@1.1.13) (2019-09-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.11...@cloudflare/component-legend@1.1.12) (2019-09-03)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.10...@cloudflare/component-legend@1.1.11) (2019-09-02)

### Bug Fixes

- **component-legend:** LOUI-780 Prevent labels wrapping ([decfe78](http://stash.cfops.it:7999/fe/stratus/commits/decfe78))

## [1.1.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.9...@cloudflare/component-legend@1.1.10) (2019-08-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.8...@cloudflare/component-legend@1.1.9) (2019-08-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.7...@cloudflare/component-legend@1.1.8) (2019-08-27)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.6...@cloudflare/component-legend@1.1.7) (2019-08-23)

### Bug Fixes

- **component-filter-bar:** UI-2641 Move react to peer deps and remove un ([080da76](http://stash.cfops.it:7999/fe/stratus/commits/080da76))
- **stratus:** UI-2641 Add metadata to other components ([2fe3798](http://stash.cfops.it:7999/fe/stratus/commits/2fe3798))

## [1.1.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.5...@cloudflare/component-legend@1.1.6) (2019-08-22)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.4...@cloudflare/component-legend@1.1.5) (2019-08-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.3...@cloudflare/component-legend@1.1.4) (2019-08-21)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.2...@cloudflare/component-legend@1.1.3) (2019-08-20)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.1...@cloudflare/component-legend@1.1.2) (2019-08-19)

**Note:** Version bump only for package @cloudflare/component-legend

## [1.1.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/component-legend@1.1.0...@cloudflare/component-legend@1.1.1) (2019-08-16)

**Note:** Version bump only for package @cloudflare/component-legend

# 1.1.0 (2019-08-16)

### Bug Fixes

- **component-legend:** UI-2453 Install deps for component-legend ([6773bb4](http://stash.cfops.it:7999/fe/stratus/commits/6773bb4))
- **component-legend:** UI-2453 Remove uneeded operators ([3596b5b](http://stash.cfops.it:7999/fe/stratus/commits/3596b5b))
- **component-legend:** UI-2453 Update color of label to use same as over ([a15cf79](http://stash.cfops.it:7999/fe/stratus/commits/a15cf79))

### Features

- **component-legend:** UI-2453 Create legend component ([04e7975](http://stash.cfops.it:7999/fe/stratus/commits/04e7975))
- **component-legend:** UI-2597 Export other components from legend comp ([9b4eb0c](http://stash.cfops.it:7999/fe/stratus/commits/9b4eb0c))

# @cloudflare/component-filter-bar

## 8.0.1

### Patch Changes

- 3cf0875: Publish the `dist/` type declarations and `es/` build again. The previous release left them out of the package.
  - @cloudflare/intl-react@1.13.2

## 8.0.0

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

- 84e4881: UI-10766: Replace react-onclickoutside with a local click-outside hook so the filter dropdown works without ReactDOM.findDOMNode on React 19.
- bf8aed8: UI-11191: Remove runtime `propTypes` declarations and unused `prop-types` / `react-moment-proptypes` dependencies ahead of React 19, preserving published TypeScript declaration contracts with JSDoc prop types.
- f5ebe77: UI-11445: Remove the unused `@cloudflare/elements` dependency. Legend now renders its stat
  tooltip and title with plain HTML and Tailwind classes, and no longer ships the legacy
  styleguide `DOCUMENTATION.js`.
  - @cloudflare/intl-react@1.13.1

## 7.3.0

### Minor Changes

- 667c4f19bd1: Updates prop types

### Patch Changes

- Updated dependencies [18d5a61f4c7]
- Updated dependencies [32038bc53bd]
- Updated dependencies [a2ee71c37de]
- Updated dependencies [667c4f19bd1]
  - @cloudflare/intl-react@1.13.0

# Changelog

All notable changes to this project will be documented in this file.

## [0.3.0] - 2026-12-18

This release makes validation stricter and closer to the JSON Schema spec. Payloads that passed before may now fail, and vice versa.

### Added

- `$patch` keyword (opt-in with `usePatch: true`) to remove properties from a schema

### Changed

- Nested `oneOf` is now enforced. Previously only a root-level `oneOf` could fail; nested ones passed silently
- `oneOf` now counts a branch as a match whenever it validates. For example, `{}` now matches `{ type: "object", properties: { a: { type: "string" } } }`, so schemas that rely on such a branch failing will now accept more payloads
- `type: "object"` and `type: "array"` now reject values of the wrong type, including `null`
- An absent optional property with a `oneOf` schema is skipped instead of failing
- `oneOf` error messages now end in `N matches found` instead of `N matches`
- Fixed `maxProperties` error messages reporting the `minProperties` value
- Fixed `oneOf` branches without a `type` failing type checks
- Fixed `not: { type: "object" }` wrongly failing for non-object values
- Fixed `minProperties`/`maxProperties` on nested objects counting the root payload's keys
- Fixed properties matched by an `additionalProperties` schema not satisfying `required`
- Fixed `additionalProperties` checking keys that contain `/` under the wrong name
- Nested `anyOf` and `allOf` are now enforced when the value is present. Previously only root-level failures were reported
- `required` now passes when the key is present, as in the spec. Previously the key also had to be matched by a schema, so `{ required: ["a"] }` rejected `{ a: 1 }`
- An absent optional object's own `required` keys are no longer checked. Previously `{}` failed if an optional object property had `required`
- `allOf` now checks each entry separately instead of merging them, so `properties` and `required` from every entry apply, and `additionalProperties: false` in one entry only allows that entry's properties
- String and number keywords (`maxLength`, `minimum`, ...) now apply to values of that type even when the schema has no `type`
- After a `oneOf`/`anyOf` matches, the rest of the schema (`properties`, `required`, `additionalProperties`, ...) is now also checked. Previously it was skipped. As in the spec, a parent's `additionalProperties: false` only allows the parent's own `properties`, not those declared in `oneOf`/`anyOf` branches; use `unevaluatedProperties: false` for that
- `unevaluatedProperties` now recognizes properties evaluated by matching `oneOf`/`anyOf` branches and `allOf` entries, including object and array properties, and ignores those from `not` and failed branches
- Defaults are now applied to absent `array` and `object` properties, then validated and filled in with their own items' and properties' defaults. Applied defaults are copies of the schema's value, and a default no longer replaces a value set by its parent's default
- Inside `oneOf`/`anyOf` branches, `array` and `object` defaults are validated before being applied, so an invalid default fails the branch, as it already did outside branches
- An absent optional object is only created by its properties' defaults when their direct `default`s meet all its `required` keys; otherwise it's left absent
- Because more of the schema is checked, and `allOf` entries are checked one by one, the first error reported for an invalid payload can differ from previous versions
- Fixed `allOf` entries without a `type` failing type checks when the parent schema has no `type`
- Fixed properties evaluated by a failed `oneOf`/`anyOf` branch counting as evaluated for `unevaluatedProperties`
- `{ type: "array" }` without `items` now allows any items instead of failing
- The `false` schema now rejects any value as a property, `additionalProperties`, `items` (except arrays of numbers/strings, which skip `items`) or `oneOf`/`anyOf`/`allOf` entry
- Fixed a `TypeError` when `errorMessages` is set and a schema is missing
- Fixed `$merge` merging arrays of objects pairwise instead of concatenating them, and crashing when merging an object with an array
- Up to ~2.8x faster validation of `oneOf`/`anyOf` schemas: errors from rejected branches no longer capture stack traces, and derived `oneOf`/`anyOf`/`allOf` schemas are cached per instance
- Because of that caching, call `setSchema()` after changing a schema object in place
- `allOf` now validates each entry separately (see below), which makes it somewhat slower on very small schemas (about 0.2 to 0.6 µs per validation in our benchmarks)
- `throw()` is now typed as returning `never`
- The exported `SchemaNavigation` type's `evaluatedProperties` is now an `EvaluatedProperties` instead of a `Set<string>`

## [0.2.4] - 2025-03-24

### Changed

- Fixed a bug where root level $ref's were not being resolved correctly

## [0.2.3] - 2025-03-19

### Changed

- Documentation typos

### Added

- Benchmarking tests for $merge

## [0.1.2] - 2025-03-07

### Added

- $merge support - see README for more information

## [0.1.1] - 2025-02-26

### Added

- Added support for $id, $ref and $defs - https://json-schema.org/understanding-json-schema/structuring
- Added support for not - https://json-schema.org/understanding-json-schema/reference/combining#not

## [0.0.19] - 2025-02-26

### Added

- Added support for applying defaults with anyOf/oneOf and tests

### Changed

- Minor code refactoring for better readability

## [0.0.18] - 2025-02-20

### Added

- Constant values support https://json-schema.org/understanding-json-schema/reference/const
- CHANGELOG.md file

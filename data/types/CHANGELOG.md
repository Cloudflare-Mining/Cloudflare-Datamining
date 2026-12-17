# Change Log

## 8.0.1

### Patch Changes

- Updated dependencies [3cf0875]
  - @cloudflare/intl-types@2.0.1

## 8.0.0

### Major Changes

- 32bf14b: UI-10808: Release the accumulated public API changes as a major. Breaking changes
  are measured against the latest registry release, not the already-drifted
  workspace manifest. This does not certify full React 19 compatibility; the
  existing React Redux peer and type limitations still apply.

  Compared with @cloudflare/types 7.0.1:

  - Remove the `LoginBanner` runtime codec and type from `api/marketing` and the
    package root.
  - Remove the `NotificationScope` runtime codec and type from `api/marketing` and
    the package root.
  - Remove the `RulesMigration` type from `api/ruleset` and the package root.
  - API response types and their codecs have changed since 7.0.1. Some fields are
    now optional or nullable (for example `PaymentMethod.last_four`,
    `LoadBalancerPool.healthy` and fields on `AccountLegacyFlags`), several
    subscription string unions are now `string`,
    `WorkerBuildGitRepositoryInput.grant_id` is no longer available on every
    provider variant, and `@cloudflare/intl-types` moves to 2.0.0.
  - Accept React `^18.0.0-0` and `^19.0.0-0` in addition to the existing React 15,
    16 and 17 peer ranges.

  The export removals already exist in the workspace. React Redux and Redux peer
  requirements remain unchanged.

### Patch Changes

- Updated dependencies [6b77dd2]
  - @cloudflare/intl-types@2.0.0

## 7.0.1

### Patch Changes

- 713d9a95ca4: dash: BANDA-1788: Add AI Search (edit) permission to WORKERS_BUILD_TOKEN_PERMISSION_GROUPS
- e0c8d6d934e: BANDA-1559 Add deploy hooks table, drawer, and delete dialog in Workers Builds settings UI
- a42ac7fb801: dash: BANDA-1476 Hide PR merge toast in Workers Builds when PR is closed/merged in user repository
- 693870bf9c4: dash: BANDA-1429: Add Connectivity Directory (read, bind) permissions to WORKERS_BUILD_TOKEN_PERMISSION_GROUPS
- bed7eea9cf9: GCSOPS-14: Show OCI plan name on the plan picker, zone landing badge, and
  the overview "Plan and Add-ons" panel for OCI accounts. Override is guarded
  by `account_type === 'oci'` and the presence of an active account-level OCI
  rate plan; both signals come from real backend data, so non-OCI customers
  can never trigger it. Tier (Entry / Essentials / Advanced / Business) is
  derived from the account's active account-level OCI rate plan, so the same
  label is shown across the zone-onboarding picker, the in-account plan-change
  flow, the zone landing plan badge / pill / chip, the overview
  SubscriptionsPanel, the PendingPlanDialog, and the ExpandedSubscription row
  in the billing subscriptions table. The new selectors live in
  `common/selectors/ociSelectors.ts`. A shared `useZonePlanLabel` hook wraps
  `mapPlansToTranslation` for the badge surfaces, and `formatPlanName` accepts
  an optional precomputed OCI override key for the SubscriptionsPanel / billing
  dialog surfaces.
- b9d86044960: Use Zod 4 for runtime schemas.
- 3c3edb4b443: BANDA-1698 Implement new inline deploy hook form and indicate builds created by deploy hooks

## 7.0.0

### Major Changes

- c6a81a7cc2f: Added new FreeTrialStatus in subscriptions

### Patch Changes

- 0a304bd113c: update publish configs to not manually set registry, set appropriate targets
- Updated dependencies [0a304bd113c]
  - @cloudflare/intl-types@1.5.7

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [6.23.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.23.4...@cloudflare/types@6.23.5) (2023-09-05)

**Note:** Version bump only for package @cloudflare/types

## [6.23.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.23.3...@cloudflare/types@6.23.4) (2023-09-05)

**Note:** Version bump only for package @cloudflare/types

## [6.23.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.23.2...@cloudflare/types@6.23.3) (2023-09-01)

**Note:** Version bump only for package @cloudflare/types

## [6.23.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.23.1...@cloudflare/types@6.23.2) (2023-08-31)

**Note:** Version bump only for package @cloudflare/types

## [6.23.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.23.0...@cloudflare/types@6.23.1) (2023-08-30)

**Note:** Version bump only for package @cloudflare/types

# [6.23.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.19...@cloudflare/types@6.23.0) (2023-08-30)

### Bug Fixes

- UI-000 update packages to latest versions ([e63ce2f](http://stash.cfops.it:7999/fe/stratus/commits/e63ce2f))

### Features

- UI-5945 add stratus packages and NX packages ([6b6ad11](http://stash.cfops.it:7999/fe/stratus/commits/6b6ad11))

## [6.21.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.18...@cloudflare/types@6.21.19) (2023-07-25)

**Note:** Version bump only for package @cloudflare/types

## [6.21.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.17...@cloudflare/types@6.21.18) (2023-07-24)

**Note:** Version bump only for package @cloudflare/types

## [6.21.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.15...@cloudflare/types@6.21.17) (2023-07-21)

### Bug Fixes

- UI-000 fix publishing for component-payment-form ([b3dfb4e](http://stash.cfops.it:7999/fe/stratus/commits/b3dfb4e))

## [6.21.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.14...@cloudflare/types@6.21.15) (2023-06-28)

**Note:** Version bump only for package @cloudflare/types

## [6.21.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.11...@cloudflare/types@6.21.14) (2023-06-27)

### Bug Fixes

- **stratus:** UI-0000 update packages with wrong versions ([133a4fe](http://stash.cfops.it:7999/fe/stratus/commits/133a4fe))
- **stratus:** UI-0000 yarn update-packages-with-wrong-version ([96e6548](http://stash.cfops.it:7999/fe/stratus/commits/96e6548))

## [6.21.11](http://bitbucket.cfdata.org:7999/fe/stratus/compare/@cloudflare/types@6.21.9...@cloudflare/types@6.21.11) (2023-05-26)

### Bug Fixes

- **stratus:** UI-0000 `yarn update-packages-with-wrong-version` ([53c7ca0](http://bitbucket.cfdata.org:7999/fe/stratus/commits/53c7ca0))

## [6.21.9](http://bitbucket.cfdata.org:7999/fe/stratus/compare/@cloudflare/types@6.21.8...@cloudflare/types@6.21.9) (2023-05-23)

**Note:** Version bump only for package @cloudflare/types

## [6.21.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.7...@cloudflare/types@6.21.8) (2023-03-23)

**Note:** Version bump only for package @cloudflare/types

## [6.21.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.6...@cloudflare/types@6.21.7) (2023-03-23)

**Note:** Version bump only for package @cloudflare/types

## [6.21.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.4...@cloudflare/types@6.21.6) (2023-02-27)

**Note:** Version bump only for package @cloudflare/types

## [6.21.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.4...@cloudflare/types@6.21.5) (2023-02-27)

**Note:** Version bump only for package @cloudflare/types

## [6.21.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.3...@cloudflare/types@6.21.4) (2023-02-27)

**Note:** Version bump only for package @cloudflare/types

## [6.21.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.2...@cloudflare/types@6.21.3) (2023-02-21)

**Note:** Version bump only for package @cloudflare/types

## [6.21.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.1...@cloudflare/types@6.21.2) (2023-02-14)

**Note:** Version bump only for package @cloudflare/types

## [6.21.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.21.0...@cloudflare/types@6.21.1) (2023-02-06)

**Note:** Version bump only for package @cloudflare/types

# [6.21.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.20.1...@cloudflare/types@6.21.0) (2023-02-03)

### Features

- **stratus:** DX-689 ZT entitlement/flag checks for ZT tiles ([ca5f48b](http://stash.cfops.it:7999/fe/stratus/commits/ca5f48b))

## [6.20.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.20.0...@cloudflare/types@6.20.1) (2023-02-02)

**Note:** Version bump only for package @cloudflare/types

# [6.20.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.12...@cloudflare/types@6.20.0) (2023-01-31)

### Features

- **app-dash:** VULN-19086: Verify PagerDuty connection requests ([6366ec8](http://stash.cfops.it:7999/fe/stratus/commits/6366ec8))

## [6.19.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.11...@cloudflare/types@6.19.12) (2023-01-30)

**Note:** Version bump only for package @cloudflare/types

## [6.19.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.10...@cloudflare/types@6.19.11) (2023-01-26)

**Note:** Version bump only for package @cloudflare/types

## [6.19.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.7...@cloudflare/types@6.19.10) (2023-01-20)

**Note:** Version bump only for package @cloudflare/types

## [6.19.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.8...@cloudflare/types@6.19.9) (2023-01-19)

**Note:** Version bump only for package @cloudflare/types

## [6.19.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.7...@cloudflare/types@6.19.8) (2023-01-16)

**Note:** Version bump only for package @cloudflare/types

## [6.19.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.6...@cloudflare/types@6.19.7) (2023-01-12)

**Note:** Version bump only for package @cloudflare/types

## [6.19.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.5...@cloudflare/types@6.19.6) (2022-12-20)

**Note:** Version bump only for package @cloudflare/types

## [6.19.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.4...@cloudflare/types@6.19.5) (2022-12-19)

**Note:** Version bump only for package @cloudflare/types

## [6.19.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.3...@cloudflare/types@6.19.4) (2022-12-16)

**Note:** Version bump only for package @cloudflare/types

## [6.19.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.2...@cloudflare/types@6.19.3) (2022-12-15)

**Note:** Version bump only for package @cloudflare/types

## [6.19.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.1...@cloudflare/types@6.19.2) (2022-12-14)

**Note:** Version bump only for package @cloudflare/types

## [6.19.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.19.0...@cloudflare/types@6.19.1) (2022-12-13)

**Note:** Version bump only for package @cloudflare/types

# [6.19.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.21...@cloudflare/types@6.19.0) (2022-12-08)

### Features

- **stratus:** PT-794 hide monthly/annual toggle for partners, fix partn ([ec43170](http://stash.cfops.it:7999/fe/stratus/commits/ec43170))

## [6.18.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.20...@cloudflare/types@6.18.21) (2022-12-02)

**Note:** Version bump only for package @cloudflare/types

## [6.18.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.19...@cloudflare/types@6.18.20) (2022-11-30)

**Note:** Version bump only for package @cloudflare/types

## [6.18.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.16...@cloudflare/types@6.18.19) (2022-11-30)

### Bug Fixes

- **stratus:** UI-000: Ran `yarn update-packages-with-wrong-version` ([d6872b8](http://stash.cfops.it:7999/fe/stratus/commits/d6872b8))

## [6.18.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.15...@cloudflare/types@6.18.16) (2022-11-18)

**Note:** Version bump only for package @cloudflare/types

## [6.18.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.14...@cloudflare/types@6.18.15) (2022-11-17)

**Note:** Version bump only for package @cloudflare/types

## [6.18.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.13...@cloudflare/types@6.18.14) (2022-11-16)

**Note:** Version bump only for package @cloudflare/types

## [6.18.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.12...@cloudflare/types@6.18.13) (2022-11-15)

**Note:** Version bump only for package @cloudflare/types

## [6.18.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.11...@cloudflare/types@6.18.12) (2022-11-15)

**Note:** Version bump only for package @cloudflare/types

## [6.18.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.10...@cloudflare/types@6.18.11) (2022-11-14)

**Note:** Version bump only for package @cloudflare/types

## [6.18.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.9...@cloudflare/types@6.18.10) (2022-11-14)

**Note:** Version bump only for package @cloudflare/types

## [6.18.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.8...@cloudflare/types@6.18.9) (2022-11-10)

**Note:** Version bump only for package @cloudflare/types

## [6.18.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.7...@cloudflare/types@6.18.8) (2022-11-10)

**Note:** Version bump only for package @cloudflare/types

## [6.18.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.6...@cloudflare/types@6.18.7) (2022-11-10)

**Note:** Version bump only for package @cloudflare/types

## [6.18.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.5...@cloudflare/types@6.18.6) (2022-11-08)

**Note:** Version bump only for package @cloudflare/types

## [6.18.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.4...@cloudflare/types@6.18.5) (2022-11-08)

**Note:** Version bump only for package @cloudflare/types

## [6.18.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.3...@cloudflare/types@6.18.4) (2022-11-07)

**Note:** Version bump only for package @cloudflare/types

## [6.18.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.2...@cloudflare/types@6.18.3) (2022-11-04)

**Note:** Version bump only for package @cloudflare/types

## [6.18.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.1...@cloudflare/types@6.18.2) (2022-11-03)

**Note:** Version bump only for package @cloudflare/types

## [6.18.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.18.0...@cloudflare/types@6.18.1) (2022-11-02)

**Note:** Version bump only for package @cloudflare/types

# [6.18.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.17.5...@cloudflare/types@6.18.0) (2022-11-02)

### Features

- **stratus:** UI-5465 Add Ent Self Serve to Rate Limiting ([faa8d8f](http://stash.cfops.it:7999/fe/stratus/commits/faa8d8f))

## [6.17.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.17.4...@cloudflare/types@6.17.5) (2022-11-01)

**Note:** Version bump only for package @cloudflare/types

## [6.17.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.17.3...@cloudflare/types@6.17.4) (2022-10-27)

**Note:** Version bump only for package @cloudflare/types

## [6.17.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.17.2...@cloudflare/types@6.17.3) (2022-10-27)

**Note:** Version bump only for package @cloudflare/types

## [6.17.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.17.1...@cloudflare/types@6.17.2) (2022-10-26)

**Note:** Version bump only for package @cloudflare/types

## [6.17.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.17.0...@cloudflare/types@6.17.1) (2022-10-26)

**Note:** Version bump only for package @cloudflare/types

# [6.17.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.16.11...@cloudflare/types@6.17.0) (2022-10-25)

### Features

- **stratus:** BILL-16147 EnablementCard enhancements, Image Resizing En ([8bf2033](http://stash.cfops.it:7999/fe/stratus/commits/8bf2033))
- **stratus:** BILL-16208 Add Ent Self Serve to Waiting Room ([ebbd836](http://stash.cfops.it:7999/fe/stratus/commits/ebbd836))

## [6.16.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.16.10...@cloudflare/types@6.16.11) (2022-10-25)

**Note:** Version bump only for package @cloudflare/types

## [6.16.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.16.9...@cloudflare/types@6.16.10) (2022-10-20)

**Note:** Version bump only for package @cloudflare/types

## [6.16.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.16.8...@cloudflare/types@6.16.9) (2022-10-19)

**Note:** Version bump only for package @cloudflare/types

## [6.16.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.16.7...@cloudflare/types@6.16.8) (2022-10-14)

**Note:** Version bump only for package @cloudflare/types

## [6.16.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.16.6...@cloudflare/types@6.16.7) (2022-10-13)

**Note:** Version bump only for package @cloudflare/types

## [6.16.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.16.5...@cloudflare/types@6.16.6) (2022-10-12)

**Note:** Version bump only for package @cloudflare/types

## [6.16.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.16.4...@cloudflare/types@6.16.5) (2022-10-06)

**Note:** Version bump only for package @cloudflare/types

## [6.16.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.16.3...@cloudflare/types@6.16.4) (2022-10-06)

**Note:** Version bump only for package @cloudflare/types

## [6.16.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.16.2...@cloudflare/types@6.16.3) (2022-10-05)

**Note:** Version bump only for package @cloudflare/types

## [6.16.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.16.1...@cloudflare/types@6.16.2) (2022-10-03)

**Note:** Version bump only for package @cloudflare/types

## [6.16.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.16.0...@cloudflare/types@6.16.1) (2022-10-03)

**Note:** Version bump only for package @cloudflare/types

# [6.16.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.27...@cloudflare/types@6.16.0) (2022-10-02)

### Features

- **stratus:** UI-5471 Enterprise Product Enablement - ACM ([ca71396](http://stash.cfops.it:7999/fe/stratus/commits/ca71396))

## [6.15.27](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.26...@cloudflare/types@6.15.27) (2022-09-27)

### Bug Fixes

- **stratus:** UI-5470 writting update ([7838c1b](http://stash.cfops.it:7999/fe/stratus/commits/7838c1b))

## [6.15.26](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.25...@cloudflare/types@6.15.26) (2022-09-23)

**Note:** Version bump only for package @cloudflare/types

## [6.15.25](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.24...@cloudflare/types@6.15.25) (2022-09-23)

**Note:** Version bump only for package @cloudflare/types

## [6.15.24](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.23...@cloudflare/types@6.15.24) (2022-09-22)

**Note:** Version bump only for package @cloudflare/types

## [6.15.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.22...@cloudflare/types@6.15.23) (2022-09-21)

**Note:** Version bump only for package @cloudflare/types

## [6.15.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.21...@cloudflare/types@6.15.22) (2022-09-20)

**Note:** Version bump only for package @cloudflare/types

## [6.15.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.20...@cloudflare/types@6.15.21) (2022-09-19)

**Note:** Version bump only for package @cloudflare/types

## [6.15.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.19...@cloudflare/types@6.15.20) (2022-09-16)

**Note:** Version bump only for package @cloudflare/types

## [6.15.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.18...@cloudflare/types@6.15.19) (2022-09-14)

**Note:** Version bump only for package @cloudflare/types

## [6.15.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.17...@cloudflare/types@6.15.18) (2022-09-02)

**Note:** Version bump only for package @cloudflare/types

## [6.15.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.16...@cloudflare/types@6.15.17) (2022-08-12)

**Note:** Version bump only for package @cloudflare/types

## [6.15.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.15...@cloudflare/types@6.15.16) (2022-08-10)

**Note:** Version bump only for package @cloudflare/types

## [6.15.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.14...@cloudflare/types@6.15.15) (2022-07-27)

**Note:** Version bump only for package @cloudflare/types

## [6.15.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.13...@cloudflare/types@6.15.14) (2022-07-26)

**Note:** Version bump only for package @cloudflare/types

## [6.15.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.12...@cloudflare/types@6.15.13) (2022-07-22)

**Note:** Version bump only for package @cloudflare/types

## [6.15.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.11...@cloudflare/types@6.15.12) (2022-07-19)

**Note:** Version bump only for package @cloudflare/types

## [6.15.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.10...@cloudflare/types@6.15.11) (2022-07-19)

**Note:** Version bump only for package @cloudflare/types

## [6.15.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.9...@cloudflare/types@6.15.10) (2022-06-21)

**Note:** Version bump only for package @cloudflare/types

## [6.15.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.8...@cloudflare/types@6.15.9) (2022-06-21)

**Note:** Version bump only for package @cloudflare/types

## [6.15.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.7...@cloudflare/types@6.15.8) (2022-06-20)

**Note:** Version bump only for package @cloudflare/types

## [6.15.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.6...@cloudflare/types@6.15.7) (2022-06-17)

**Note:** Version bump only for package @cloudflare/types

## [6.15.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.5...@cloudflare/types@6.15.6) (2022-06-14)

**Note:** Version bump only for package @cloudflare/types

## [6.15.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.4...@cloudflare/types@6.15.5) (2022-06-14)

**Note:** Version bump only for package @cloudflare/types

## [6.15.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.3...@cloudflare/types@6.15.4) (2022-06-07)

**Note:** Version bump only for package @cloudflare/types

## [6.15.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.2...@cloudflare/types@6.15.3) (2022-06-07)

**Note:** Version bump only for package @cloudflare/types

## [6.15.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.1...@cloudflare/types@6.15.2) (2022-06-07)

**Note:** Version bump only for package @cloudflare/types

## [6.15.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.15.0...@cloudflare/types@6.15.1) (2022-05-30)

**Note:** Version bump only for package @cloudflare/types

# [6.15.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.27...@cloudflare/types@6.15.0) (2022-05-30)

### Features

- **stratus:** UI-5222 remove intl-core dependency from [@cloudflare](http://stash.cfops.it:7999/cloudflare)/type ([c790bf7](http://stash.cfops.it:7999/fe/stratus/commits/c790bf7))

## [6.14.27](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.26...@cloudflare/types@6.14.27) (2022-05-30)

**Note:** Version bump only for package @cloudflare/types

## [6.14.26](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.25...@cloudflare/types@6.14.26) (2022-05-24)

**Note:** Version bump only for package @cloudflare/types

## [6.14.25](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.24...@cloudflare/types@6.14.25) (2022-05-13)

### Bug Fixes

- **stratus:** WC-390 Hide Custom Domains tab on old nav ([edcab01](http://stash.cfops.it:7999/fe/stratus/commits/edcab01))

## [6.14.24](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.23...@cloudflare/types@6.14.24) (2022-05-12)

**Note:** Version bump only for package @cloudflare/types

## [6.14.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.22...@cloudflare/types@6.14.23) (2022-05-10)

**Note:** Version bump only for package @cloudflare/types

## [6.14.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.21...@cloudflare/types@6.14.22) (2022-05-10)

### Bug Fixes

- **stratus:** WC-370 Hide Workers managed DNS records ([b28d158](http://stash.cfops.it:7999/fe/stratus/commits/b28d158))

## [6.14.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.20...@cloudflare/types@6.14.21) (2022-05-09)

**Note:** Version bump only for package @cloudflare/types

## [6.14.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.19...@cloudflare/types@6.14.20) (2022-05-09)

**Note:** Version bump only for package @cloudflare/types

## [6.14.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.18...@cloudflare/types@6.14.19) (2022-05-08)

**Note:** Version bump only for package @cloudflare/types

## [6.14.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.17...@cloudflare/types@6.14.18) (2022-05-05)

**Note:** Version bump only for package @cloudflare/types

## [6.14.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.16...@cloudflare/types@6.14.17) (2022-05-05)

**Note:** Version bump only for package @cloudflare/types

## [6.14.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.15...@cloudflare/types@6.14.16) (2022-05-04)

**Note:** Version bump only for package @cloudflare/types

## [6.14.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.14...@cloudflare/types@6.14.15) (2022-05-04)

**Note:** Version bump only for package @cloudflare/types

## [6.14.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.13...@cloudflare/types@6.14.14) (2022-05-04)

**Note:** Version bump only for package @cloudflare/types

## [6.14.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.12...@cloudflare/types@6.14.13) (2022-05-03)

**Note:** Version bump only for package @cloudflare/types

## [6.14.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.11...@cloudflare/types@6.14.12) (2022-04-26)

**Note:** Version bump only for package @cloudflare/types

## [6.14.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.10...@cloudflare/types@6.14.11) (2022-04-20)

**Note:** Version bump only for package @cloudflare/types

## [6.14.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.9...@cloudflare/types@6.14.10) (2022-04-06)

**Note:** Version bump only for package @cloudflare/types

## [6.14.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.8...@cloudflare/types@6.14.9) (2022-04-06)

**Note:** Version bump only for package @cloudflare/types

## [6.14.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.7...@cloudflare/types@6.14.8) (2022-03-29)

**Note:** Version bump only for package @cloudflare/types

## [6.14.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.6...@cloudflare/types@6.14.7) (2022-03-29)

**Note:** Version bump only for package @cloudflare/types

## [6.14.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.5...@cloudflare/types@6.14.6) (2022-03-29)

**Note:** Version bump only for package @cloudflare/types

## [6.14.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.4...@cloudflare/types@6.14.5) (2022-03-24)

**Note:** Version bump only for package @cloudflare/types

## [6.14.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.3...@cloudflare/types@6.14.4) (2022-03-23)

**Note:** Version bump only for package @cloudflare/types

## [6.14.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.2...@cloudflare/types@6.14.3) (2022-03-23)

**Note:** Version bump only for package @cloudflare/types

## [6.14.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.1...@cloudflare/types@6.14.2) (2022-03-22)

**Note:** Version bump only for package @cloudflare/types

## [6.14.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.14.0...@cloudflare/types@6.14.1) (2022-03-16)

**Note:** Version bump only for package @cloudflare/types

# [6.14.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.13.8...@cloudflare/types@6.14.0) (2022-03-11)

### Features

- **stratus:** WC-180 DNS Routing UI ([527e372](http://stash.cfops.it:7999/fe/stratus/commits/527e372))

## [6.13.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.13.7...@cloudflare/types@6.13.8) (2022-03-09)

**Note:** Version bump only for package @cloudflare/types

## [6.13.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.13.6...@cloudflare/types@6.13.7) (2022-03-08)

**Note:** Version bump only for package @cloudflare/types

## [6.13.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.13.5...@cloudflare/types@6.13.6) (2022-03-01)

**Note:** Version bump only for package @cloudflare/types

## [6.13.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.13.4...@cloudflare/types@6.13.5) (2022-03-01)

**Note:** Version bump only for package @cloudflare/types

## [6.13.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.13.3...@cloudflare/types@6.13.4) (2022-02-19)

**Note:** Version bump only for package @cloudflare/types

## [6.13.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.13.2...@cloudflare/types@6.13.3) (2022-02-16)

**Note:** Version bump only for package @cloudflare/types

## [6.13.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.13.1...@cloudflare/types@6.13.2) (2022-02-14)

**Note:** Version bump only for package @cloudflare/types

## [6.13.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.13.0...@cloudflare/types@6.13.1) (2022-02-08)

**Note:** Version bump only for package @cloudflare/types

# [6.13.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.12.0...@cloudflare/types@6.13.0) (2022-02-04)

### Features

- **types:** A11Y-571 Add XOR type ([24a20dd](http://stash.cfops.it:7999/fe/stratus/commits/24a20dd))

# [6.12.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.19...@cloudflare/types@6.12.0) (2022-02-01)

### Features

- **stratus:** DNS-7212 Re-add DNSKEY support ([4ea0d1b](http://stash.cfops.it:7999/fe/stratus/commits/4ea0d1b))

## [6.11.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.18...@cloudflare/types@6.11.19) (2021-12-28)

**Note:** Version bump only for package @cloudflare/types

## [6.11.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.16...@cloudflare/types@6.11.18) (2021-12-21)

**Note:** Version bump only for package @cloudflare/types

## [6.11.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.16...@cloudflare/types@6.11.17) (2021-12-21)

**Note:** Version bump only for package @cloudflare/types

## [6.11.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.15...@cloudflare/types@6.11.16) (2021-12-09)

### Bug Fixes

- **stratus:** DNS-7356 Use new dns_firewall routes ([c28bb84](http://stash.cfops.it:7999/fe/stratus/commits/c28bb84))

## [6.11.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.14...@cloudflare/types@6.11.15) (2021-12-07)

**Note:** Version bump only for package @cloudflare/types

## [6.11.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.13...@cloudflare/types@6.11.14) (2021-12-06)

**Note:** Version bump only for package @cloudflare/types

## [6.11.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.12...@cloudflare/types@6.11.13) (2021-12-03)

**Note:** Version bump only for package @cloudflare/types

## [6.11.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.11...@cloudflare/types@6.11.12) (2021-11-23)

**Note:** Version bump only for package @cloudflare/types

## [6.11.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.10...@cloudflare/types@6.11.11) (2021-11-22)

### Bug Fixes

- **component-payment-form:** BILL-13259 Captcha challenge_jwt rework ([7b8171f](http://stash.cfops.it:7999/fe/stratus/commits/7b8171f))

## [6.11.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.9...@cloudflare/types@6.11.10) (2021-11-15)

**Note:** Version bump only for package @cloudflare/types

## [6.11.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.8...@cloudflare/types@6.11.9) (2021-11-05)

**Note:** Version bump only for package @cloudflare/types

## [6.11.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.7...@cloudflare/types@6.11.8) (2021-11-04)

**Note:** Version bump only for package @cloudflare/types

## [6.11.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.6...@cloudflare/types@6.11.7) (2021-11-04)

**Note:** Version bump only for package @cloudflare/types

## [6.11.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.5...@cloudflare/types@6.11.6) (2021-11-04)

**Note:** Version bump only for package @cloudflare/types

## [6.11.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.4...@cloudflare/types@6.11.5) (2021-11-02)

**Note:** Version bump only for package @cloudflare/types

## [6.11.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.3...@cloudflare/types@6.11.4) (2021-11-02)

**Note:** Version bump only for package @cloudflare/types

## [6.11.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.2...@cloudflare/types@6.11.3) (2021-11-02)

**Note:** Version bump only for package @cloudflare/types

## [6.11.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.1...@cloudflare/types@6.11.2) (2021-11-02)

**Note:** Version bump only for package @cloudflare/types

## [6.11.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.11.0...@cloudflare/types@6.11.1) (2021-11-02)

**Note:** Version bump only for package @cloudflare/types

# [6.11.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.24...@cloudflare/types@6.11.0) (2021-10-28)

### Bug Fixes

- **stratus:** UI-000: Ran yarn run v1.18.0 ([54f1c7e](http://stash.cfops.it:7999/fe/stratus/commits/54f1c7e))

### Features

- **stratus:** CUSTESC-15596 Use /page_rules/quota endpoint instead of e ([f138e8b](http://stash.cfops.it:7999/fe/stratus/commits/f138e8b))

## [6.8.24](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.23...@cloudflare/types@6.8.24) (2021-09-28)

**Note:** Version bump only for package @cloudflare/types

## [6.8.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.22...@cloudflare/types@6.8.23) (2021-09-28)

**Note:** Version bump only for package @cloudflare/types

## [6.8.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.21...@cloudflare/types@6.8.22) (2021-09-21)

**Note:** Version bump only for package @cloudflare/types

## [6.8.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.20...@cloudflare/types@6.8.21) (2021-09-17)

**Note:** Version bump only for package @cloudflare/types

## [6.8.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.18...@cloudflare/types@6.8.20) (2021-09-15)

**Note:** Version bump only for package @cloudflare/types

## [6.8.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.17...@cloudflare/types@6.8.18) (2021-08-25)

**Note:** Version bump only for package @cloudflare/types

## [6.8.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.15...@cloudflare/types@6.8.17) (2021-08-18)

### Bug Fixes

- **stratus:** UI-4574: fix npm packages ([497727f](http://stash.cfops.it:7999/fe/stratus/commits/497727f))

## [6.8.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.13...@cloudflare/types@6.8.15) (2021-07-27)

### Bug Fixes

- **stratus:** UI-4462: yarn update-package-with-wrong-version ([6c39f3e](http://stash.cfops.it:7999/fe/stratus/commits/6c39f3e))

## [6.8.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.12...@cloudflare/types@6.8.13) (2021-07-08)

**Note:** Version bump only for package @cloudflare/types

## [6.8.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.11...@cloudflare/types@6.8.12) (2021-07-08)

**Note:** Version bump only for package @cloudflare/types

## [6.8.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.10...@cloudflare/types@6.8.11) (2021-07-08)

**Note:** Version bump only for package @cloudflare/types

## [6.8.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.9...@cloudflare/types@6.8.10) (2021-06-24)

**Note:** Version bump only for package @cloudflare/types

## [6.8.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.8...@cloudflare/types@6.8.9) (2021-06-16)

**Note:** Version bump only for package @cloudflare/types

## [6.8.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.7...@cloudflare/types@6.8.8) (2021-06-16)

**Note:** Version bump only for package @cloudflare/types

## [6.8.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.6...@cloudflare/types@6.8.7) (2021-06-16)

### Bug Fixes

- **stratus:** DNS-6652 Remove DNSKEY support ([8d93de0](http://stash.cfops.it:7999/fe/stratus/commits/8d93de0))

## [6.8.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.5...@cloudflare/types@6.8.6) (2021-06-15)

**Note:** Version bump only for package @cloudflare/types

## [6.8.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.4...@cloudflare/types@6.8.5) (2021-06-15)

**Note:** Version bump only for package @cloudflare/types

## [6.8.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.3...@cloudflare/types@6.8.4) (2021-06-14)

**Note:** Version bump only for package @cloudflare/types

## [6.8.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.2...@cloudflare/types@6.8.3) (2021-06-14)

**Note:** Version bump only for package @cloudflare/types

## [6.8.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.1...@cloudflare/types@6.8.2) (2021-06-14)

**Note:** Version bump only for package @cloudflare/types

## [6.8.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.8.0...@cloudflare/types@6.8.1) (2021-06-03)

**Note:** Version bump only for package @cloudflare/types

# [6.8.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.31...@cloudflare/types@6.8.0) (2021-05-28)

### Bug Fixes

- **stratus:** UI-4337: Ran `yarn update-packages-with-wrong-version` ([1b5c822](http://stash.cfops.it:7999/fe/stratus/commits/1b5c822))
- **stratus:** UI-4337: Ran `yarn update-packages-with-wrong-version` ([691550e](http://stash.cfops.it:7999/fe/stratus/commits/691550e))

### Features

- **util-billing-calculator:** BILL-11847 calculate usage component ([2ef0b3b](http://stash.cfops.it:7999/fe/stratus/commits/2ef0b3b))

## [6.7.31](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.30...@cloudflare/types@6.7.31) (2021-05-19)

### Bug Fixes

- **util-billing-calculator:** BILL-11517 fix correct typing ([5a28163](http://stash.cfops.it:7999/fe/stratus/commits/5a28163))

## [6.7.30](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.29...@cloudflare/types@6.7.30) (2021-05-11)

**Note:** Version bump only for package @cloudflare/types

## [6.7.29](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.28...@cloudflare/types@6.7.29) (2021-04-29)

**Note:** Version bump only for package @cloudflare/types

## [6.7.28](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.27...@cloudflare/types@6.7.28) (2021-04-29)

**Note:** Version bump only for package @cloudflare/types

## [6.7.27](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.26...@cloudflare/types@6.7.27) (2021-04-26)

**Note:** Version bump only for package @cloudflare/types

## [6.7.26](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.25...@cloudflare/types@6.7.26) (2021-04-26)

**Note:** Version bump only for package @cloudflare/types

## [6.7.25](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.24...@cloudflare/types@6.7.25) (2021-04-23)

**Note:** Version bump only for package @cloudflare/types

## [6.7.24](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.23...@cloudflare/types@6.7.24) (2021-04-22)

**Note:** Version bump only for package @cloudflare/types

## [6.7.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.22...@cloudflare/types@6.7.23) (2021-04-20)

**Note:** Version bump only for package @cloudflare/types

## [6.7.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.21...@cloudflare/types@6.7.22) (2021-04-16)

**Note:** Version bump only for package @cloudflare/types

## [6.7.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.19...@cloudflare/types@6.7.21) (2021-04-15)

### Bug Fixes

- **stratus:** UI-4238: Ran `yarn update-packages-with-wrong-version` ([baccb6f](http://stash.cfops.it:7999/fe/stratus/commits/baccb6f))

## [6.7.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.18...@cloudflare/types@6.7.19) (2021-04-07)

**Note:** Version bump only for package @cloudflare/types

## [6.7.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.17...@cloudflare/types@6.7.18) (2021-04-07)

**Note:** Version bump only for package @cloudflare/types

## [6.7.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.16...@cloudflare/types@6.7.17) (2021-04-01)

**Note:** Version bump only for package @cloudflare/types

## [6.7.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.15...@cloudflare/types@6.7.16) (2021-03-29)

**Note:** Version bump only for package @cloudflare/types

## [6.7.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.14...@cloudflare/types@6.7.15) (2021-03-29)

**Note:** Version bump only for package @cloudflare/types

## [6.7.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.13...@cloudflare/types@6.7.14) (2021-03-26)

**Note:** Version bump only for package @cloudflare/types

## [6.7.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.12...@cloudflare/types@6.7.13) (2021-03-23)

**Note:** Version bump only for package @cloudflare/types

## [6.7.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.11...@cloudflare/types@6.7.12) (2021-03-22)

**Note:** Version bump only for package @cloudflare/types

## [6.7.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.10...@cloudflare/types@6.7.11) (2021-03-17)

**Note:** Version bump only for package @cloudflare/types

## [6.7.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.9...@cloudflare/types@6.7.10) (2021-03-15)

**Note:** Version bump only for package @cloudflare/types

## [6.7.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.8...@cloudflare/types@6.7.9) (2021-03-12)

**Note:** Version bump only for package @cloudflare/types

## [6.7.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.7...@cloudflare/types@6.7.8) (2021-03-11)

**Note:** Version bump only for package @cloudflare/types

## [6.7.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.6...@cloudflare/types@6.7.7) (2021-03-03)

**Note:** Version bump only for package @cloudflare/types

## [6.7.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.5...@cloudflare/types@6.7.6) (2021-03-03)

**Note:** Version bump only for package @cloudflare/types

## [6.7.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.4...@cloudflare/types@6.7.5) (2021-03-01)

**Note:** Version bump only for package @cloudflare/types

## [6.7.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.3...@cloudflare/types@6.7.4) (2021-02-26)

**Note:** Version bump only for package @cloudflare/types

## [6.7.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.2...@cloudflare/types@6.7.3) (2021-02-04)

**Note:** Version bump only for package @cloudflare/types

## [6.7.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.7.0...@cloudflare/types@6.7.2) (2021-01-29)

### Bug Fixes

- **stratus:** UI-0000: Ran `yarn update-packages-with-wrong-version` ([a2bf1f1](http://stash.cfops.it:7999/fe/stratus/commits/a2bf1f1))

# [6.7.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.25...@cloudflare/types@6.7.0) (2021-01-22)

### Features

- EW-4352 show Enterprise Workers Plan Card for workers_trial sub ([b5aecf0](http://stash.cfops.it:7999/fe/stratus/commits/b5aecf0))

## [6.6.25](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.24...@cloudflare/types@6.6.25) (2021-01-21)

**Note:** Version bump only for package @cloudflare/types

## [6.6.24](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.23...@cloudflare/types@6.6.24) (2021-01-18)

**Note:** Version bump only for package @cloudflare/types

## [6.6.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.22...@cloudflare/types@6.6.23) (2021-01-14)

**Note:** Version bump only for package @cloudflare/types

## [6.6.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.21...@cloudflare/types@6.6.22) (2020-12-21)

**Note:** Version bump only for package @cloudflare/types

## [6.6.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.20...@cloudflare/types@6.6.21) (2020-12-21)

**Note:** Version bump only for package @cloudflare/types

## [6.6.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.19...@cloudflare/types@6.6.20) (2020-12-21)

**Note:** Version bump only for package @cloudflare/types

## [6.6.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.18...@cloudflare/types@6.6.19) (2020-12-16)

**Note:** Version bump only for package @cloudflare/types

## [6.6.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.17...@cloudflare/types@6.6.18) (2020-12-15)

**Note:** Version bump only for package @cloudflare/types

## [6.6.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.16...@cloudflare/types@6.6.17) (2020-12-11)

**Note:** Version bump only for package @cloudflare/types

## [6.6.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.15...@cloudflare/types@6.6.16) (2020-12-11)

**Note:** Version bump only for package @cloudflare/types

## [6.6.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.14...@cloudflare/types@6.6.15) (2020-12-11)

**Note:** Version bump only for package @cloudflare/types

## [6.6.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.13...@cloudflare/types@6.6.14) (2020-12-09)

**Note:** Version bump only for package @cloudflare/types

## [6.6.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.12...@cloudflare/types@6.6.13) (2020-12-08)

**Note:** Version bump only for package @cloudflare/types

## [6.6.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.11...@cloudflare/types@6.6.12) (2020-12-02)

**Note:** Version bump only for package @cloudflare/types

## [6.6.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.10...@cloudflare/types@6.6.11) (2020-12-02)

**Note:** Version bump only for package @cloudflare/types

## [6.6.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.9...@cloudflare/types@6.6.10) (2020-11-19)

**Note:** Version bump only for package @cloudflare/types

## [6.6.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.8...@cloudflare/types@6.6.9) (2020-11-18)

**Note:** Version bump only for package @cloudflare/types

## [6.6.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.7...@cloudflare/types@6.6.8) (2020-11-18)

**Note:** Version bump only for package @cloudflare/types

## [6.6.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.6...@cloudflare/types@6.6.7) (2020-11-18)

**Note:** Version bump only for package @cloudflare/types

## [6.6.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.5...@cloudflare/types@6.6.6) (2020-10-26)

**Note:** Version bump only for package @cloudflare/types

## [6.6.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.4...@cloudflare/types@6.6.5) (2020-10-26)

**Note:** Version bump only for package @cloudflare/types

## [6.6.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.3...@cloudflare/types@6.6.4) (2020-10-26)

**Note:** Version bump only for package @cloudflare/types

## [6.6.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.2...@cloudflare/types@6.6.3) (2020-10-21)

**Note:** Version bump only for package @cloudflare/types

## [6.6.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.1...@cloudflare/types@6.6.2) (2020-10-21)

**Note:** Version bump only for package @cloudflare/types

## [6.6.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.6.0...@cloudflare/types@6.6.1) (2020-10-20)

**Note:** Version bump only for package @cloudflare/types

# [6.6.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.119...@cloudflare/types@6.6.0) (2020-10-20)

### Features

- EW-3943: Roll `wrangler login` token instead of creating another ([0817850](http://stash.cfops.it:7999/fe/stratus/commits/0817850))

## [6.5.119](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.118...@cloudflare/types@6.5.119) (2020-09-14)

**Note:** Version bump only for package @cloudflare/types

## [6.5.118](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.117...@cloudflare/types@6.5.118) (2020-09-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.117](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.116...@cloudflare/types@6.5.117) (2020-09-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.116](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.115...@cloudflare/types@6.5.116) (2020-09-09)

**Note:** Version bump only for package @cloudflare/types

## [6.5.115](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.113...@cloudflare/types@6.5.115) (2020-08-24)

### Bug Fixes

- **stratus:** UI-000: Run `yarn update-packages-with-wrong-version` ([4343e53](http://stash.cfops.it:7999/fe/stratus/commits/4343e53))

## [6.5.113](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.112...@cloudflare/types@6.5.113) (2020-08-19)

**Note:** Version bump only for package @cloudflare/types

## [6.5.112](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.111...@cloudflare/types@6.5.112) (2020-08-17)

**Note:** Version bump only for package @cloudflare/types

## [6.5.111](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.110...@cloudflare/types@6.5.111) (2020-08-12)

**Note:** Version bump only for package @cloudflare/types

## [6.5.110](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.109...@cloudflare/types@6.5.110) (2020-08-11)

**Note:** Version bump only for package @cloudflare/types

## [6.5.109](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.107...@cloudflare/types@6.5.109) (2020-08-11)

**Note:** Version bump only for package @cloudflare/types

## [6.5.107](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.106...@cloudflare/types@6.5.107) (2020-08-06)

**Note:** Version bump only for package @cloudflare/types

## [6.5.106](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.105...@cloudflare/types@6.5.106) (2020-08-05)

**Note:** Version bump only for package @cloudflare/types

## [6.5.105](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.104...@cloudflare/types@6.5.105) (2020-08-04)

**Note:** Version bump only for package @cloudflare/types

## [6.5.104](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.103...@cloudflare/types@6.5.104) (2020-08-04)

**Note:** Version bump only for package @cloudflare/types

## [6.5.103](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.102...@cloudflare/types@6.5.103) (2020-07-31)

**Note:** Version bump only for package @cloudflare/types

## [6.5.102](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.101...@cloudflare/types@6.5.102) (2020-07-31)

**Note:** Version bump only for package @cloudflare/types

## [6.5.101](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.100...@cloudflare/types@6.5.101) (2020-07-30)

**Note:** Version bump only for package @cloudflare/types

## [6.5.100](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.99...@cloudflare/types@6.5.100) (2020-07-29)

**Note:** Version bump only for package @cloudflare/types

## [6.5.99](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.98...@cloudflare/types@6.5.99) (2020-07-28)

**Note:** Version bump only for package @cloudflare/types

## [6.5.98](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.97...@cloudflare/types@6.5.98) (2020-07-28)

**Note:** Version bump only for package @cloudflare/types

## [6.5.97](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.96...@cloudflare/types@6.5.97) (2020-07-24)

**Note:** Version bump only for package @cloudflare/types

## [6.5.96](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.95...@cloudflare/types@6.5.96) (2020-07-22)

**Note:** Version bump only for package @cloudflare/types

## [6.5.95](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.94...@cloudflare/types@6.5.95) (2020-07-21)

**Note:** Version bump only for package @cloudflare/types

## [6.5.94](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.93...@cloudflare/types@6.5.94) (2020-07-21)

**Note:** Version bump only for package @cloudflare/types

## [6.5.93](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.92...@cloudflare/types@6.5.93) (2020-07-17)

**Note:** Version bump only for package @cloudflare/types

## [6.5.92](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.91...@cloudflare/types@6.5.92) (2020-07-16)

**Note:** Version bump only for package @cloudflare/types

## [6.5.91](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.90...@cloudflare/types@6.5.91) (2020-07-14)

**Note:** Version bump only for package @cloudflare/types

## [6.5.90](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.89...@cloudflare/types@6.5.90) (2020-07-14)

**Note:** Version bump only for package @cloudflare/types

## [6.5.89](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.88...@cloudflare/types@6.5.89) (2020-07-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.88](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.87...@cloudflare/types@6.5.88) (2020-07-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.87](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.86...@cloudflare/types@6.5.87) (2020-07-09)

**Note:** Version bump only for package @cloudflare/types

## [6.5.86](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.85...@cloudflare/types@6.5.86) (2020-07-07)

**Note:** Version bump only for package @cloudflare/types

## [6.5.85](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.84...@cloudflare/types@6.5.85) (2020-07-03)

**Note:** Version bump only for package @cloudflare/types

## [6.5.84](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.83...@cloudflare/types@6.5.84) (2020-07-01)

**Note:** Version bump only for package @cloudflare/types

## [6.5.83](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.82...@cloudflare/types@6.5.83) (2020-06-30)

**Note:** Version bump only for package @cloudflare/types

## [6.5.82](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.81...@cloudflare/types@6.5.82) (2020-06-30)

**Note:** Version bump only for package @cloudflare/types

## [6.5.81](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.80...@cloudflare/types@6.5.81) (2020-06-30)

**Note:** Version bump only for package @cloudflare/types

## [6.5.80](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.79...@cloudflare/types@6.5.80) (2020-06-29)

**Note:** Version bump only for package @cloudflare/types

## [6.5.79](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.78...@cloudflare/types@6.5.79) (2020-06-23)

**Note:** Version bump only for package @cloudflare/types

## [6.5.78](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.77...@cloudflare/types@6.5.78) (2020-06-19)

**Note:** Version bump only for package @cloudflare/types

## [6.5.77](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.76...@cloudflare/types@6.5.77) (2020-06-15)

**Note:** Version bump only for package @cloudflare/types

## [6.5.76](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.75...@cloudflare/types@6.5.76) (2020-06-12)

**Note:** Version bump only for package @cloudflare/types

## [6.5.75](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.74...@cloudflare/types@6.5.75) (2020-06-11)

**Note:** Version bump only for package @cloudflare/types

## [6.5.74](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.73...@cloudflare/types@6.5.74) (2020-06-09)

**Note:** Version bump only for package @cloudflare/types

## [6.5.73](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.72...@cloudflare/types@6.5.73) (2020-06-04)

**Note:** Version bump only for package @cloudflare/types

## [6.5.72](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.71...@cloudflare/types@6.5.72) (2020-06-01)

**Note:** Version bump only for package @cloudflare/types

## [6.5.71](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.70...@cloudflare/types@6.5.71) (2020-05-30)

**Note:** Version bump only for package @cloudflare/types

## [6.5.70](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.69...@cloudflare/types@6.5.70) (2020-05-29)

**Note:** Version bump only for package @cloudflare/types

## [6.5.69](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.68...@cloudflare/types@6.5.69) (2020-05-29)

**Note:** Version bump only for package @cloudflare/types

## [6.5.68](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.67...@cloudflare/types@6.5.68) (2020-05-29)

**Note:** Version bump only for package @cloudflare/types

## [6.5.67](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.66...@cloudflare/types@6.5.67) (2020-05-28)

**Note:** Version bump only for package @cloudflare/types

## [6.5.66](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.65...@cloudflare/types@6.5.66) (2020-05-28)

**Note:** Version bump only for package @cloudflare/types

## [6.5.65](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.64...@cloudflare/types@6.5.65) (2020-05-28)

**Note:** Version bump only for package @cloudflare/types

## [6.5.64](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.63...@cloudflare/types@6.5.64) (2020-05-21)

**Note:** Version bump only for package @cloudflare/types

## [6.5.63](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.62...@cloudflare/types@6.5.63) (2020-05-15)

**Note:** Version bump only for package @cloudflare/types

## [6.5.62](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.61...@cloudflare/types@6.5.62) (2020-05-15)

**Note:** Version bump only for package @cloudflare/types

## [6.5.61](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.60...@cloudflare/types@6.5.61) (2020-05-14)

**Note:** Version bump only for package @cloudflare/types

## [6.5.60](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.59...@cloudflare/types@6.5.60) (2020-05-13)

**Note:** Version bump only for package @cloudflare/types

## [6.5.59](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.58...@cloudflare/types@6.5.59) (2020-05-12)

**Note:** Version bump only for package @cloudflare/types

## [6.5.58](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.57...@cloudflare/types@6.5.58) (2020-05-05)

**Note:** Version bump only for package @cloudflare/types

## [6.5.57](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.56...@cloudflare/types@6.5.57) (2020-04-30)

**Note:** Version bump only for package @cloudflare/types

## [6.5.56](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.54...@cloudflare/types@6.5.56) (2020-04-29)

**Note:** Version bump only for package @cloudflare/types

## [6.5.54](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.52...@cloudflare/types@6.5.54) (2020-04-27)

**Note:** Version bump only for package @cloudflare/types

## [6.5.52](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.51...@cloudflare/types@6.5.52) (2020-04-25)

**Note:** Version bump only for package @cloudflare/types

## [6.5.51](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.50...@cloudflare/types@6.5.51) (2020-04-24)

**Note:** Version bump only for package @cloudflare/types

## [6.5.50](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.49...@cloudflare/types@6.5.50) (2020-04-22)

**Note:** Version bump only for package @cloudflare/types

## [6.5.49](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.48...@cloudflare/types@6.5.49) (2020-04-22)

**Note:** Version bump only for package @cloudflare/types

## [6.5.48](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.47...@cloudflare/types@6.5.48) (2020-04-17)

**Note:** Version bump only for package @cloudflare/types

## [6.5.47](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.46...@cloudflare/types@6.5.47) (2020-04-17)

**Note:** Version bump only for package @cloudflare/types

## [6.5.46](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.45...@cloudflare/types@6.5.46) (2020-04-17)

**Note:** Version bump only for package @cloudflare/types

## [6.5.45](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.44...@cloudflare/types@6.5.45) (2020-04-16)

**Note:** Version bump only for package @cloudflare/types

## [6.5.44](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.43...@cloudflare/types@6.5.44) (2020-04-14)

**Note:** Version bump only for package @cloudflare/types

## [6.5.43](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.42...@cloudflare/types@6.5.43) (2020-04-13)

**Note:** Version bump only for package @cloudflare/types

## [6.5.42](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.41...@cloudflare/types@6.5.42) (2020-04-09)

**Note:** Version bump only for package @cloudflare/types

## [6.5.41](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.40...@cloudflare/types@6.5.41) (2020-04-09)

**Note:** Version bump only for package @cloudflare/types

## [6.5.40](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.39...@cloudflare/types@6.5.40) (2020-04-07)

**Note:** Version bump only for package @cloudflare/types

## [6.5.39](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.37...@cloudflare/types@6.5.39) (2020-04-04)

### Bug Fixes

- **stratus:** UI-3344: Run `yarn update-package-with-wrong-version` cmd ([c85f943](http://stash.cfops.it:7999/fe/stratus/commits/c85f943))

## [6.5.37](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.36...@cloudflare/types@6.5.37) (2020-03-27)

**Note:** Version bump only for package @cloudflare/types

## [6.5.36](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.35...@cloudflare/types@6.5.36) (2020-03-27)

**Note:** Version bump only for package @cloudflare/types

## [6.5.35](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.34...@cloudflare/types@6.5.35) (2020-03-27)

**Note:** Version bump only for package @cloudflare/types

## [6.5.34](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.33...@cloudflare/types@6.5.34) (2020-03-27)

**Note:** Version bump only for package @cloudflare/types

## [6.5.33](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.32...@cloudflare/types@6.5.33) (2020-03-23)

**Note:** Version bump only for package @cloudflare/types

## [6.5.32](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.31...@cloudflare/types@6.5.32) (2020-03-23)

**Note:** Version bump only for package @cloudflare/types

## [6.5.31](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.30...@cloudflare/types@6.5.31) (2020-03-21)

**Note:** Version bump only for package @cloudflare/types

## [6.5.30](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.29...@cloudflare/types@6.5.30) (2020-03-20)

**Note:** Version bump only for package @cloudflare/types

## [6.5.29](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.28...@cloudflare/types@6.5.29) (2020-03-18)

**Note:** Version bump only for package @cloudflare/types

## [6.5.28](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.27...@cloudflare/types@6.5.28) (2020-03-18)

**Note:** Version bump only for package @cloudflare/types

## [6.5.27](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.26...@cloudflare/types@6.5.27) (2020-03-18)

**Note:** Version bump only for package @cloudflare/types

## [6.5.26](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.25...@cloudflare/types@6.5.26) (2020-03-13)

**Note:** Version bump only for package @cloudflare/types

## [6.5.25](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.20...@cloudflare/types@6.5.25) (2020-03-12)

**Note:** Version bump only for package @cloudflare/types

## [6.5.24](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.20...@cloudflare/types@6.5.24) (2020-03-12)

**Note:** Version bump only for package @cloudflare/types

## [6.5.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.20...@cloudflare/types@6.5.23) (2020-03-12)

**Note:** Version bump only for package @cloudflare/types

## [6.5.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.20...@cloudflare/types@6.5.22) (2020-03-11)

**Note:** Version bump only for package @cloudflare/types

## [6.5.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.20...@cloudflare/types@6.5.21) (2020-03-11)

**Note:** Version bump only for package @cloudflare/types

## [6.5.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.19...@cloudflare/types@6.5.20) (2020-03-11)

**Note:** Version bump only for package @cloudflare/types

## [6.5.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.18...@cloudflare/types@6.5.19) (2020-03-11)

**Note:** Version bump only for package @cloudflare/types

## [6.5.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.17...@cloudflare/types@6.5.18) (2020-03-11)

**Note:** Version bump only for package @cloudflare/types

## [6.5.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.17) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.16) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.15) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.14) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.13) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.12) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.11) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.10) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.9) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.8) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.7) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.6) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.5) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.4) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.3) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.1...@cloudflare/types@6.5.2) (2020-03-10)

**Note:** Version bump only for package @cloudflare/types

## [6.5.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.5.0...@cloudflare/types@6.5.1) (2020-03-05)

**Note:** Version bump only for package @cloudflare/types

# [6.5.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.30...@cloudflare/types@6.5.0) (2020-03-05)

### Features

- **page-proxyanything:** PA-1400: Landing page for PAYG ([79523be](http://stash.cfops.it:7999/fe/stratus/commits/79523be))

## [6.4.30](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.29...@cloudflare/types@6.4.30) (2020-03-03)

**Note:** Version bump only for package @cloudflare/types

## [6.4.29](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.28...@cloudflare/types@6.4.29) (2020-03-02)

**Note:** Version bump only for package @cloudflare/types

## [6.4.28](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.27...@cloudflare/types@6.4.28) (2020-02-25)

**Note:** Version bump only for package @cloudflare/types

## [6.4.27](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.26...@cloudflare/types@6.4.27) (2020-02-24)

**Note:** Version bump only for package @cloudflare/types

## [6.4.26](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.25...@cloudflare/types@6.4.26) (2020-02-24)

**Note:** Version bump only for package @cloudflare/types

## [6.4.25](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.24...@cloudflare/types@6.4.25) (2020-02-21)

**Note:** Version bump only for package @cloudflare/types

## [6.4.24](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.23...@cloudflare/types@6.4.24) (2020-02-20)

**Note:** Version bump only for package @cloudflare/types

## [6.4.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.22...@cloudflare/types@6.4.23) (2020-02-19)

**Note:** Version bump only for package @cloudflare/types

## [6.4.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.21...@cloudflare/types@6.4.22) (2020-02-14)

**Note:** Version bump only for package @cloudflare/types

## [6.4.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.20...@cloudflare/types@6.4.21) (2020-02-14)

**Note:** Version bump only for package @cloudflare/types

## [6.4.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.19...@cloudflare/types@6.4.20) (2020-02-14)

**Note:** Version bump only for package @cloudflare/types

## [6.4.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.17...@cloudflare/types@6.4.19) (2020-02-12)

**Note:** Version bump only for package @cloudflare/types

## [6.4.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.16...@cloudflare/types@6.4.17) (2020-02-10)

**Note:** Version bump only for package @cloudflare/types

## [6.4.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.15...@cloudflare/types@6.4.16) (2020-02-10)

**Note:** Version bump only for package @cloudflare/types

## [6.4.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.14...@cloudflare/types@6.4.15) (2020-02-10)

**Note:** Version bump only for package @cloudflare/types

## [6.4.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.13...@cloudflare/types@6.4.14) (2020-02-05)

**Note:** Version bump only for package @cloudflare/types

## [6.4.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.12...@cloudflare/types@6.4.13) (2020-02-05)

**Note:** Version bump only for package @cloudflare/types

## [6.4.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.8...@cloudflare/types@6.4.12) (2020-02-02)

### Bug Fixes

- **types:** ONB-374 Add sideEffects false ([3811eb1](http://stash.cfops.it:7999/fe/stratus/commits/3811eb1))

## [6.4.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.8...@cloudflare/types@6.4.11) (2020-02-02)

### Bug Fixes

- **types:** ONB-374 Add sideEffects false ([3811eb1](http://stash.cfops.it:7999/fe/stratus/commits/3811eb1))

## [6.4.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.7...@cloudflare/types@6.4.8) (2020-01-31)

**Note:** Version bump only for package @cloudflare/types

## [6.4.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.6...@cloudflare/types@6.4.7) (2020-01-30)

### Bug Fixes

- **types:** ONB-374 Add intl-core to dependencies ([e8be634](http://stash.cfops.it:7999/fe/stratus/commits/e8be634))

## [6.4.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.5...@cloudflare/types@6.4.6) (2020-01-29)

**Note:** Version bump only for package @cloudflare/types

## [6.4.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.3...@cloudflare/types@6.4.5) (2020-01-28)

**Note:** Version bump only for package @cloudflare/types

## [6.4.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.3...@cloudflare/types@6.4.4) (2020-01-27)

**Note:** Version bump only for package @cloudflare/types

## [6.4.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.2...@cloudflare/types@6.4.3) (2020-01-17)

**Note:** Version bump only for package @cloudflare/types

## [6.4.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.1...@cloudflare/types@6.4.2) (2020-01-15)

**Note:** Version bump only for package @cloudflare/types

## [6.4.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.4.0...@cloudflare/types@6.4.1) (2020-01-13)

**Note:** Version bump only for package @cloudflare/types

# [6.4.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.3.3...@cloudflare/types@6.4.0) (2020-01-08)

### Features

- **style-container:** UI-3100 support verticalAlign prop ([3d88bf0](http://stash.cfops.it:7999/fe/stratus/commits/3d88bf0))

## [6.3.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.3.2...@cloudflare/types@6.3.3) (2020-01-07)

**Note:** Version bump only for package @cloudflare/types

## [6.3.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.3.1...@cloudflare/types@6.3.2) (2019-12-20)

**Note:** Version bump only for package @cloudflare/types

## [6.3.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.3.0...@cloudflare/types@6.3.1) (2019-12-20)

**Note:** Version bump only for package @cloudflare/types

# [6.3.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.2.1...@cloudflare/types@6.3.0) (2019-12-20)

### Features

- **types:** TSX-160 add selective mapped types ([6989415](http://stash.cfops.it:7999/fe/stratus/commits/6989415))

## [6.2.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.2.0...@cloudflare/types@6.2.1) (2019-12-18)

### Bug Fixes

- **stratus:** APILIB-1304 change totp_configured to optional ([ee94b51](http://stash.cfops.it:7999/fe/stratus/commits/ee94b51))

# [6.2.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.0.3...@cloudflare/types@6.2.0) (2019-12-17)

### Features

- **stratus:** APILIB-1304 Fix typescript errors ([a4bb023](http://stash.cfops.it:7999/fe/stratus/commits/a4bb023))

# [6.1.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.0.3...@cloudflare/types@6.1.0) (2019-12-17)

### Features

- **stratus:** APILIB-1304 Fix typescript errors ([a4bb023](http://stash.cfops.it:7999/fe/stratus/commits/a4bb023))

## [6.0.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.0.2...@cloudflare/types@6.0.3) (2019-12-15)

**Note:** Version bump only for package @cloudflare/types

## [6.0.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.0.1...@cloudflare/types@6.0.2) (2019-12-13)

**Note:** Version bump only for package @cloudflare/types

## [6.0.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@6.0.0...@cloudflare/types@6.0.1) (2019-12-12)

**Note:** Version bump only for package @cloudflare/types

# [6.0.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.4.4...@cloudflare/types@6.0.0) (2019-12-12)

### Bug Fixes

- **types:** RUM-277 Remove deprecated browser insights nodes ([ac086e2](http://stash.cfops.it:7999/fe/stratus/commits/ac086e2))

### BREAKING CHANGES

- **types:** Removed deprecated graphql nodes

## [5.4.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.4.3...@cloudflare/types@5.4.4) (2019-12-10)

**Note:** Version bump only for package @cloudflare/types

## [5.4.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.4.2...@cloudflare/types@5.4.3) (2019-12-10)

**Note:** Version bump only for package @cloudflare/types

## [5.4.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.4.1...@cloudflare/types@5.4.2) (2019-12-09)

**Note:** Version bump only for package @cloudflare/types

## [5.4.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.4.0...@cloudflare/types@5.4.1) (2019-12-09)

**Note:** Version bump only for package @cloudflare/types

# [5.4.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.2.0...@cloudflare/types@5.4.0) (2019-12-07)

### Features

- **types:** ONB-297 Derive all types from codecs ([871208e](http://stash.cfops.it:7999/fe/stratus/commits/871208e))

# [5.3.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.2.0...@cloudflare/types@5.3.0) (2019-12-07)

### Features

- **types:** ONB-297 Derive all types from codecs ([871208e](http://stash.cfops.it:7999/fe/stratus/commits/871208e))

# [5.2.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.0.6...@cloudflare/types@5.2.0) (2019-12-05)

### Features

- **types:** AS-4373 Added Alert type to [@cloudflare](http://stash.cfops.it:7999/cloudflare)/types ([5b21a4d](http://stash.cfops.it:7999/fe/stratus/commits/5b21a4d))

# [5.1.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.0.6...@cloudflare/types@5.1.0) (2019-12-03)

### Features

- **types:** AS-4373 Added Alert type to [@cloudflare](http://stash.cfops.it:7999/cloudflare)/types ([5b21a4d](http://stash.cfops.it:7999/fe/stratus/commits/5b21a4d))

## [5.0.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.0.4...@cloudflare/types@5.0.6) (2019-11-26)

**Note:** Version bump only for package @cloudflare/types

## [5.0.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.0.4...@cloudflare/types@5.0.5) (2019-11-26)

**Note:** Version bump only for package @cloudflare/types

## [5.0.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.0.2...@cloudflare/types@5.0.4) (2019-11-22)

**Note:** Version bump only for package @cloudflare/types

## [5.0.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.0.2...@cloudflare/types@5.0.3) (2019-11-22)

**Note:** Version bump only for package @cloudflare/types

## [5.0.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.0.1...@cloudflare/types@5.0.2) (2019-11-21)

**Note:** Version bump only for package @cloudflare/types

## [5.0.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@5.0.0...@cloudflare/types@5.0.1) (2019-11-21)

**Note:** Version bump only for package @cloudflare/types

# [5.0.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@3.0.1...@cloudflare/types@5.0.0) (2019-11-20)

### Features

- **types:** ONB-280 Move [@cloudflare](http://stash.cfops.it:7999/cloudflare)/types to common/util ([69f2fda](http://stash.cfops.it:7999/fe/stratus/commits/69f2fda))
- **util-en-garde:** TSX-153 Make en-garde wrap io-ts ([95bb19e](http://stash.cfops.it:7999/fe/stratus/commits/95bb19e))

### BREAKING CHANGES

- **util-en-garde:** Rather than en-garde simply being composable type guards, we are wrapping io-ts to
  provide similar functionality with a nicer API.
- **types:** No longer types-only, supports runtime code now.

# [4.0.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@3.0.1...@cloudflare/types@4.0.0) (2019-11-19)

### Features

- **types:** ONB-280 Move [@cloudflare](http://stash.cfops.it:7999/cloudflare)/types to common/util ([69f2fda](http://stash.cfops.it:7999/fe/stratus/commits/69f2fda))
- **util-en-garde:** TSX-153 Make en-garde wrap io-ts ([95bb19e](http://stash.cfops.it:7999/fe/stratus/commits/95bb19e))

### BREAKING CHANGES

- **util-en-garde:** Rather than en-garde simply being composable type guards, we are wrapping io-ts to
  provide similar functionality with a nicer API.
- **types:** No longer types-only, supports runtime code now.

## [3.0.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@3.0.0...@cloudflare/types@3.0.1) (2019-11-13)

**Note:** Version bump only for package @cloudflare/types

# [3.0.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.2.9...@cloudflare/types@3.0.0) (2019-11-13)

### Bug Fixes

- **stratus:** UI-0000: update package conflicts ([2b7c2e0](http://stash.cfops.it:7999/fe/stratus/commits/2b7c2e0))
- **stratus:** UI-2859: bump all package versions ([4cb3c90](http://stash.cfops.it:7999/fe/stratus/commits/4cb3c90))
- **stratus:** UI-2859: bump all package versions ([6db21c2](http://stash.cfops.it:7999/fe/stratus/commits/6db21c2))
- **stratus:** UI-2859: fix [@cloudflare](http://stash.cfops.it:7999/cloudflare)/types version ([a375284](http://stash.cfops.it:7999/fe/stratus/commits/a375284))
- **style-container:** TSX-144 Add missing color props ([8121606](http://stash.cfops.it:7999/fe/stratus/commits/8121606))

### Features

- **types:** TSX-146 Add Reverse type helper, rename Append ([8a0157e](http://stash.cfops.it:7999/fe/stratus/commits/8a0157e))

### BREAKING CHANGES

- **types:** Renamed Append to Prepend since that is what it's actually doing

# [2.0.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.2.9...@cloudflare/types@2.0.0) (2019-11-12)

### Bug Fixes

- **stratus:** UI-0000: update package conflicts ([2b7c2e0](http://stash.cfops.it:7999/fe/stratus/commits/2b7c2e0))
- **stratus:** UI-2859: bump all package versions ([4cb3c90](http://stash.cfops.it:7999/fe/stratus/commits/4cb3c90))
- **stratus:** UI-2859: bump all package versions ([6db21c2](http://stash.cfops.it:7999/fe/stratus/commits/6db21c2))
- **stratus:** UI-2859: fix [@cloudflare](http://stash.cfops.it:7999/cloudflare)/types version ([a375284](http://stash.cfops.it:7999/fe/stratus/commits/a375284))
- **style-container:** TSX-144 Add missing color props ([8121606](http://stash.cfops.it:7999/fe/stratus/commits/8121606))

### Features

- **types:** TSX-146 Add Reverse type helper, rename Append ([8a0157e](http://stash.cfops.it:7999/fe/stratus/commits/8a0157e))

### BREAKING CHANGES

- **types:** Renamed Append to Prepend since that is what it's actually doing

## [1.2.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.2.8...@cloudflare/types@1.2.9) (2019-10-03)

**Note:** Version bump only for package @cloudflare/types

## [1.2.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.2.7...@cloudflare/types@1.2.8) (2019-09-30)

**Note:** Version bump only for package @cloudflare/types

## [1.2.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.2.6...@cloudflare/types@1.2.7) (2019-09-20)

**Note:** Version bump only for package @cloudflare/types

## [1.2.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.2.5...@cloudflare/types@1.2.6) (2019-09-19)

**Note:** Version bump only for package @cloudflare/types

## [1.2.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.2.4...@cloudflare/types@1.2.5) (2019-09-18)

**Note:** Version bump only for package @cloudflare/types

## [1.2.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.2.3...@cloudflare/types@1.2.4) (2019-09-17)

**Note:** Version bump only for package @cloudflare/types

## [1.2.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.2.2...@cloudflare/types@1.2.3) (2019-09-16)

**Note:** Version bump only for package @cloudflare/types

## [1.2.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.2.1...@cloudflare/types@1.2.2) (2019-09-10)

**Note:** Version bump only for package @cloudflare/types

## [1.2.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.2.0...@cloudflare/types@1.2.1) (2019-09-10)

**Note:** Version bump only for package @cloudflare/types

# [1.2.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.13...@cloudflare/types@1.2.0) (2019-09-09)

### Features

- **types:** RUM-105 Add ValueOfReadonlyArray type helper ([cce1d2a](http://stash.cfops.it:7999/fe/stratus/commits/cce1d2a))
- **types:** RUM-105 Update ValueOfArray type to support ReadonlyArray ([b4eafcb](http://stash.cfops.it:7999/fe/stratus/commits/b4eafcb))

## [1.1.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.12...@cloudflare/types@1.1.13) (2019-09-04)

**Note:** Version bump only for package @cloudflare/types

## [1.1.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.11...@cloudflare/types@1.1.12) (2019-09-04)

**Note:** Version bump only for package @cloudflare/types

## [1.1.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.10...@cloudflare/types@1.1.11) (2019-09-03)

**Note:** Version bump only for package @cloudflare/types

## [1.1.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.9...@cloudflare/types@1.1.10) (2019-09-03)

**Note:** Version bump only for package @cloudflare/types

## [1.1.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.8...@cloudflare/types@1.1.9) (2019-09-02)

**Note:** Version bump only for package @cloudflare/types

## [1.1.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.7...@cloudflare/types@1.1.8) (2019-08-27)

**Note:** Version bump only for package @cloudflare/types

## [1.1.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.6...@cloudflare/types@1.1.7) (2019-08-23)

**Note:** Version bump only for package @cloudflare/types

## [1.1.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.5...@cloudflare/types@1.1.6) (2019-08-20)

**Note:** Version bump only for package @cloudflare/types

## [1.1.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.4...@cloudflare/types@1.1.5) (2019-08-16)

**Note:** Version bump only for package @cloudflare/types

## [1.1.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.3...@cloudflare/types@1.1.4) (2019-08-13)

**Note:** Version bump only for package @cloudflare/types

## [1.1.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.2...@cloudflare/types@1.1.3) (2019-08-09)

**Note:** Version bump only for package @cloudflare/types

## [1.1.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.1...@cloudflare/types@1.1.2) (2019-08-06)

**Note:** Version bump only for package @cloudflare/types

## [1.1.1](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.1.0...@cloudflare/types@1.1.1) (2019-08-05)

**Note:** Version bump only for package @cloudflare/types

# [1.1.0](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.46...@cloudflare/types@1.1.0) (2019-07-29)

### Features

- **types:** TSX-133 Add ReduxConnectedProps type and connected componen ([d18e7f3](http://stash.cfops.it:7999/fe/stratus/commits/d18e7f3))

## [1.0.46](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.45...@cloudflare/types@1.0.46) (2019-07-21)

**Note:** Version bump only for package @cloudflare/types

## [1.0.45](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.44...@cloudflare/types@1.0.45) (2019-07-19)

**Note:** Version bump only for package @cloudflare/types

## [1.0.44](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.43...@cloudflare/types@1.0.44) (2019-07-17)

**Note:** Version bump only for package @cloudflare/types

## [1.0.43](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.42...@cloudflare/types@1.0.43) (2019-07-10)

**Note:** Version bump only for package @cloudflare/types

## [1.0.42](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.41...@cloudflare/types@1.0.42) (2019-07-10)

**Note:** Version bump only for package @cloudflare/types

## [1.0.41](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.40...@cloudflare/types@1.0.41) (2019-07-05)

**Note:** Version bump only for package @cloudflare/types

## [1.0.40](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.39...@cloudflare/types@1.0.40) (2019-07-01)

**Note:** Version bump only for package @cloudflare/types

## [1.0.39](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.38...@cloudflare/types@1.0.39) (2019-06-26)

**Note:** Version bump only for package @cloudflare/types

## [1.0.38](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.37...@cloudflare/types@1.0.38) (2019-06-24)

**Note:** Version bump only for package @cloudflare/types

## [1.0.37](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.36...@cloudflare/types@1.0.37) (2019-06-20)

**Note:** Version bump only for package @cloudflare/types

## [1.0.36](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.35...@cloudflare/types@1.0.36) (2019-06-17)

**Note:** Version bump only for package @cloudflare/types

## [1.0.35](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.34...@cloudflare/types@1.0.35) (2019-06-12)

**Note:** Version bump only for package @cloudflare/types

## [1.0.34](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.33...@cloudflare/types@1.0.34) (2019-06-12)

**Note:** Version bump only for package @cloudflare/types

## [1.0.33](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.32...@cloudflare/types@1.0.33) (2019-05-29)

**Note:** Version bump only for package @cloudflare/types

## [1.0.32](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.31...@cloudflare/types@1.0.32) (2019-05-22)

**Note:** Version bump only for package @cloudflare/types

## [1.0.31](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.30...@cloudflare/types@1.0.31) (2019-05-22)

**Note:** Version bump only for package @cloudflare/types

## [1.0.30](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.29...@cloudflare/types@1.0.30) (2019-05-21)

**Note:** Version bump only for package @cloudflare/types

## [1.0.29](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.28...@cloudflare/types@1.0.29) (2019-05-18)

**Note:** Version bump only for package @cloudflare/types

## [1.0.28](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.27...@cloudflare/types@1.0.28) (2019-05-15)

**Note:** Version bump only for package @cloudflare/types

## [1.0.27](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.26...@cloudflare/types@1.0.27) (2019-05-14)

**Note:** Version bump only for package @cloudflare/types

## [1.0.26](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.25...@cloudflare/types@1.0.26) (2019-05-13)

**Note:** Version bump only for package @cloudflare/types

## [1.0.25](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.24...@cloudflare/types@1.0.25) (2019-05-10)

**Note:** Version bump only for package @cloudflare/types

## [1.0.24](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.23...@cloudflare/types@1.0.24) (2019-05-09)

**Note:** Version bump only for package @cloudflare/types

## [1.0.23](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.22...@cloudflare/types@1.0.23) (2019-05-06)

**Note:** Version bump only for package @cloudflare/types

## [1.0.22](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.21...@cloudflare/types@1.0.22) (2019-05-02)

**Note:** Version bump only for package @cloudflare/types

## [1.0.21](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.20...@cloudflare/types@1.0.21) (2019-04-22)

**Note:** Version bump only for package @cloudflare/types

## [1.0.20](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.19...@cloudflare/types@1.0.20) (2019-04-22)

**Note:** Version bump only for package @cloudflare/types

## [1.0.19](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.18...@cloudflare/types@1.0.19) (2019-04-15)

**Note:** Version bump only for package @cloudflare/types

## [1.0.18](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.17...@cloudflare/types@1.0.18) (2019-04-11)

**Note:** Version bump only for package @cloudflare/types

## [1.0.17](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.16...@cloudflare/types@1.0.17) (2019-04-10)

**Note:** Version bump only for package @cloudflare/types

## [1.0.16](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.15...@cloudflare/types@1.0.16) (2019-04-04)

**Note:** Version bump only for package @cloudflare/types

## [1.0.15](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.14...@cloudflare/types@1.0.15) (2019-04-01)

**Note:** Version bump only for package @cloudflare/types

## [1.0.14](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.13...@cloudflare/types@1.0.14) (2019-03-13)

**Note:** Version bump only for package @cloudflare/types

## [1.0.13](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.12...@cloudflare/types@1.0.13) (2019-03-11)

**Note:** Version bump only for package @cloudflare/types

## [1.0.12](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.11...@cloudflare/types@1.0.12) (2019-03-11)

**Note:** Version bump only for package @cloudflare/types

## [1.0.11](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.10...@cloudflare/types@1.0.11) (2019-03-05)

**Note:** Version bump only for package @cloudflare/types

## [1.0.10](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.9...@cloudflare/types@1.0.10) (2019-03-01)

**Note:** Version bump only for package @cloudflare/types

## [1.0.9](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.8...@cloudflare/types@1.0.9) (2019-02-23)

**Note:** Version bump only for package @cloudflare/types

## [1.0.8](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.7...@cloudflare/types@1.0.8) (2019-02-23)

**Note:** Version bump only for package @cloudflare/types

## [1.0.7](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.6...@cloudflare/types@1.0.7) (2019-02-20)

**Note:** Version bump only for package @cloudflare/types

## [1.0.6](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.5...@cloudflare/types@1.0.6) (2019-02-07)

**Note:** Version bump only for package @cloudflare/types

<a name="1.0.5"></a>

## [1.0.5](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.4...@cloudflare/types@1.0.5) (2019-02-03)

**Note:** Version bump only for package @cloudflare/types

<a name="1.0.4"></a>

## [1.0.4](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.3...@cloudflare/types@1.0.4) (2019-01-29)

**Note:** Version bump only for package @cloudflare/types

<a name="1.0.3"></a>

## [1.0.3](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.2...@cloudflare/types@1.0.3) (2019-01-22)

**Note:** Version bump only for package @cloudflare/types

<a name="1.0.2"></a>

## [1.0.2](http://stash.cfops.it:7999/fe/stratus/compare/@cloudflare/types@1.0.1...@cloudflare/types@1.0.2) (2019-01-09)

**Note:** Version bump only for package @cloudflare/types

<a name="1.0.1"></a>

## 1.0.1 (2018-12-03)

**Note:** Version bump only for package @cloudflare/types

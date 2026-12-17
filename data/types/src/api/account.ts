import { eg } from '@cloudflare/util-en-garde';
import type { TypeFromCodec } from '@cloudflare/util-en-garde';

import { Permissions } from './permissions';
import { MembershipsPolicy } from './policy';
import { User } from './user';

export type ElementType<T> =
  // is type T an array of elements of type U? If so, return U. Otherwise, return the "never" type (the input is not an array).
  T extends Array<infer U> ? U : never;

export const AccountEnforceTwoFactorManagedBy = eg.object({
  policy_id: eg.string,
  organization_id: eg.union([eg.string, eg.null])
});

export type AccountEnforceTwoFactorManagedBy = TypeFromCodec<
  typeof AccountEnforceTwoFactorManagedBy
>;

export const AccountSettings = eg.object({
  access_approval_expiry: eg.union([eg.string, eg.null]),
  enforce_twofactor: eg.boolean,
  enforce_twofactor_read_only: eg.boolean.optional,
  enforce_twofactor_managed_by: eg.union([AccountEnforceTwoFactorManagedBy, eg.null]).optional,
  api_access_enabled: eg.union([eg.boolean, eg.null]),
  oauth_app_access_enabled: eg.union([eg.boolean, eg.null]),
  abuse_contact_email: eg.union([eg.string, eg.null])
});

export type AccountSettings = TypeFromCodec<typeof AccountSettings>;

export const AccountMeta = eg.object({
  has_pro_zones: eg.boolean,
  has_business_zones: eg.boolean,
  has_enterprise_zones: eg.boolean
});

export type AccountMeta = TypeFromCodec<typeof AccountMeta>;

export const AccountLegacyFlagStatus = eg.object({
  enabled: eg.boolean
});

export type AccountLegacyFlagStatus = TypeFromCodec<typeof AccountLegacyFlagStatus>;

export const AccountLegacyFlagEnterpriseZoneQuota = eg.object({
  maximum: eg.number,
  current: eg.number,
  available: eg.number
});

export type AccountLegacyFlagEnterpriseZoneQuota = TypeFromCodec<
  typeof AccountLegacyFlagEnterpriseZoneQuota
>;

export const AccountLegacyFlags = eg.object({
  dns_firewall: AccountLegacyFlagStatus.optional,
  china_network_visible: AccountLegacyFlagStatus.optional,
  china_private_key_network_deployment: AccountLegacyFlagStatus.optional,
  cname_signup: AccountLegacyFlagStatus.optional,
  custom_pages: AccountLegacyFlagStatus.optional,
  enterprise_zone_quota: AccountLegacyFlagEnterpriseZoneQuota.optional,
  zone_create_prohibited: eg.boolean.optional
});

export type AccountLegacyFlags = TypeFromCodec<typeof AccountLegacyFlags>;

export const AccountQuotaValues = eg.object({
  remaining: eg.number,
  used: eg.number
});

export type AccountQuotaValues = TypeFromCodec<typeof AccountQuotaValues>;

export const AccountQuota = eg.object({
  bulk_pro: AccountQuotaValues.optional,
  bulk_biz: AccountQuotaValues.optional,
  bulk_ent: AccountQuotaValues.optional
});
export type AccountQuota = TypeFromCodec<typeof AccountQuota>;

export const AccountRole = eg.object({
  id: eg.string,
  name: eg.string,
  description: eg.string,
  permissions: Permissions
});

export type AccountRole = TypeFromCodec<typeof AccountRole>;

export const AccountMemberResourceGroup = eg.object({
  id: eg.string,
  name: eg.string.optional,
  metadata: eg.object({
    editable: eg.boolean
  }).optional
});

export type AccountMemberResourceGroup = TypeFromCodec<typeof AccountMemberResourceGroup>;

export const AccountMemberPermissionGroup = eg.object({
  id: eg.string,
  name: eg.string.optional
});

export type AccountMemberPermissionGroup = TypeFromCodec<typeof AccountMemberPermissionGroup>;

export const AccountMemberPolicy = eg.array(
  eg.object({
    id: eg.string.optional,
    access: eg.string,
    permission_groups: eg.array(AccountMemberPermissionGroup),
    resource_groups: eg.array(AccountMemberResourceGroup)
  })
);

export type AccountMemberPolicy = TypeFromCodec<typeof AccountMemberPolicy>;

export const AccountMember = eg.object({
  id: eg.string,
  email: eg.string,
  user: eg.pick(User, [
    'id',
    'first_name',
    'last_name',
    'email',
    'two_factor_authentication_enabled'
  ]),
  status: eg.union([eg.literal('accepted'), eg.literal('pending'), eg.literal('rejected')]),
  api_access_enabled: eg.union([eg.boolean, eg.null]).optional,
  roles: eg.array(AccountRole),
  policies: eg.array(MembershipsPolicy).optional,
  user_groups: eg.array(eg.any)
});

export type AccountMember = TypeFromCodec<typeof AccountMember>;

export const WebhookEvent = eg.object({
  'ssl.certificate.deletion.failed': eg.boolean,
  'ssl.certificate.deletion.succeeded': eg.boolean,
  'ssl.certificate.deployment.failed': eg.boolean,
  'ssl.certificate.deployment.succeeded': eg.boolean,
  'ssl.certificate.renewal.failed': eg.boolean,
  'ssl.certificate.renewal.succeeded': eg.boolean,
  'ssl.certificate.renewal.upcoming_certificate_expiration_notification': eg.boolean,
  'ssl.certificate.validation.failed': eg.boolean,
  'ssl.certificate.validation.succeeded': eg.boolean,
  'ssl.custom_hostname_certificate.validation.failed': eg.boolean,
  'ssl.custom_hostname_certificate.validation.succeeded': eg.boolean,
  'ssl.dedicated_certificate.issuance.failed': eg.boolean,
  'ssl.dedicated_certificate.issuance.succeeded': eg.boolean
});

export type WebhookEvent = TypeFromCodec<typeof WebhookEvent>;

// Triggers incomplete
export const AccountWebhook = eg.object({
  id: eg.string,
  category: eg.string,
  triggers: eg.any,
  url: eg.string,
  secret: eg.string,
  events: WebhookEvent
});

export type AccountWebhook = TypeFromCodec<typeof AccountWebhook>;

export const AccountInvite = eg.object({
  account_pubname: eg.string,
  user_email: eg.string
});

export type AccountInvite = TypeFromCodec<typeof AccountInvite>;

export const Account = eg.object({
  id: eg.string,
  name: eg.string,
  type: eg.string.optional,
  residency_mode: eg.string.optional,
  provisioning_mode: eg.string.optional,
  enterprise_provisioning_status: eg.string.optional,
  created_on: eg.string.optional,
  managed_by: eg.object({
    parent_org_id: eg.string.optional,
    parent_org_name: eg.string.optional,
    should_display_parent_orgs: eg.boolean.optional
  }).optional,
  // GRM-1173: cf-www inlines tags on the account-list response; optional
  // since /client/v4/accounts doesn't return it and older fixtures lack it.
  tags: eg.record(eg.string, eg.string).optional,
  settings: AccountSettings,
  meta: AccountMeta,
  legacy_flags: AccountLegacyFlags
});
export type Account = TypeFromCodec<typeof Account>;

export const AccountLegoState = eg.union([
  eg.literal('pending'),
  eg.literal('completed'),
  eg.literal('signed'),
  eg.literal('')
]);
export type AccountLegoState = TypeFromCodec<typeof AccountLegoState>;

export const AccountSubscriptionType = eg.union([
  eg.literal('paygo'),
  eg.literal('contract'),
  eg.literal('')
]);
export type AccountSubscriptionType = TypeFromCodec<typeof AccountSubscriptionType>;

export const AccountLegoProduct = eg.union([
  eg.literal('access'),
  eg.literal('rate_limiting'),
  eg.literal('load_balancing'),
  eg.literal('stream'),
  eg.literal('workers'),
  eg.literal('r2'),
  eg.literal('argo'),
  eg.literal('bot_management'),
  eg.literal('')
]);
export type AccountLegoProduct = TypeFromCodec<typeof AccountLegoProduct>;

export const AccountLegoContact = eg.object({
  first_name: eg.string,
  last_name: eg.string,
  email: eg.string,
  organization: eg.string.optional
});
export type AccountLegoContact = TypeFromCodec<typeof AccountLegoContact>;

export const AccountLegoContactAPI = eg.object({
  contact: AccountLegoContact
});
export type AccountLegoContactAPI = TypeFromCodec<typeof AccountLegoContactAPI>;

export const AccountLegoContract = eg.object({
  lego_state: AccountLegoState.optional,
  subscription_type: AccountSubscriptionType.optional
});
export type AccountLegoContract = TypeFromCodec<typeof AccountLegoContract>;

const baseRuleProperties = {
  id: eg.string,
  expression: eg.string.optional,
  description: eg.string.optional,
  version: eg.string.optional,
  enabled: eg.boolean.optional,
  last_updated: eg.string.optional,
  ref: eg.string.optional
};

export const AccountFirewallRulesetHTTPApplication = eg.object({
  ...baseRuleProperties,
  action: eg.literal('select_config'),
  position: eg.object({
    index: eg.number,
    after: eg.string,
    before: eg.string
  }),
  action_parameters: eg.object({
    http_application: eg.string,
    version: eg.number,
    lock_by_default: eg.boolean
  })
});

export type AccountFirewallRulesetHTTPApplication = TypeFromCodec<
  typeof AccountFirewallRulesetHTTPApplication
>;

export const RulesetOverrideHTTPApplication = eg.object({
  id: eg.string,
  name: eg.string,
  description: eg.string,
  kind: eg.union([eg.literal('root'), eg.literal('managed'), eg.literal('custom')]),
  phase: eg.string.optional,
  version: eg.string,
  last_updated: eg.string,
  rules: eg.array(AccountFirewallRulesetHTTPApplication)
});

export type RulesetOverrideHTTPApplication = TypeFromCodec<typeof RulesetOverrideHTTPApplication>;

import { describe, expect, it } from 'vitest';

import { Account } from './account';

const baseAccount = {
  id: 'account-id',
  name: 'Account name',
  settings: {
    access_approval_expiry: null,
    enforce_twofactor: false,
    api_access_enabled: true,
    oauth_app_access_enabled: true,
    abuse_contact_email: null
  },
  meta: {
    has_pro_zones: false,
    has_business_zones: false,
    has_enterprise_zones: false
  },
  legacy_flags: {}
};

describe('Account enterprise provisioning fields', () => {
  it.each(['pending', 'completed', 'rejected', 'cancelled'])(
    'accepts the %s assisted provisioning status',
    enterprise_provisioning_status => {
      expect(
        Account.is({
          ...baseAccount,
          provisioning_mode: 'assisted',
          enterprise_provisioning_status
        })
      ).toBe(true);
    }
  );

  it('accepts an ordinary account without provisioning fields', () => {
    expect(Account.is(baseAccount)).toBe(true);
  });

  it.each([{ provisioning_mode: 'assisted' }, { enterprise_provisioning_status: 'pending' }])(
    'accepts a partial provisioning response',
    fields => {
      expect(Account.is({ ...baseAccount, ...fields })).toBe(true);
    }
  );

  it('accepts unfamiliar string values for forward compatibility', () => {
    expect(
      Account.is({
        ...baseAccount,
        provisioning_mode: 'future-mode',
        enterprise_provisioning_status: 'future-status'
      })
    ).toBe(true);
  });

  it.each(['provisioning_mode', 'enterprise_provisioning_status'])(
    'rejects a non-string %s',
    field => {
      expect(Account.is({ ...baseAccount, [field]: 1 })).toBe(false);
    }
  );
});

describe('Account enforce_twofactor managed settings', () => {
  it('accepts an unmanaged account with explicit false/null lock fields', () => {
    expect(
      Account.is({
        ...baseAccount,
        settings: {
          ...baseAccount.settings,
          enforce_twofactor_read_only: false,
          enforce_twofactor_managed_by: null
        }
      })
    ).toBe(true);
  });

  it('accepts a managed account with policy_id and organization_id', () => {
    expect(
      Account.is({
        ...baseAccount,
        settings: {
          ...baseAccount.settings,
          enforce_twofactor: true,
          enforce_twofactor_read_only: true,
          enforce_twofactor_managed_by: {
            policy_id: 'policy-1',
            organization_id: 'org-1'
          }
        }
      })
    ).toBe(true);
  });

  it('accepts a managed account when organization_id is null', () => {
    expect(
      Account.is({
        ...baseAccount,
        settings: {
          ...baseAccount.settings,
          enforce_twofactor: true,
          enforce_twofactor_read_only: true,
          enforce_twofactor_managed_by: {
            policy_id: 'policy-1',
            organization_id: null
          }
        }
      })
    ).toBe(true);
  });

  it('rejects a managed object missing policy_id', () => {
    expect(
      Account.is({
        ...baseAccount,
        settings: {
          ...baseAccount.settings,
          enforce_twofactor_read_only: true,
          enforce_twofactor_managed_by: {
            organization_id: 'org-1'
          }
        }
      })
    ).toBe(false);
  });
});

import { describe, expect, it } from 'vitest';

import { Subscription } from './subscription';

const product = {
  name: 'synthetic-product',
  period: 'monthly',
  billing: 'subscription',
  public_name: 'Synthetic Product',
  duration: 1
};

const subscription = {
  id: 'synthetic-subscription',
  currency: 'USD',
  component_values: [],
  product,
  frequency: 'monthly',
  rate_plan: {
    id: 'synthetic-plan',
    public_name: 'Synthetic Plan',
    currency: 'USD',
    scope: 'account',
    externally_managed: false,
    is_contract: true,
    sets: null
  }
};

const legacyNextRatePlan = {
  rate_plan: {
    id: 'synthetic-next-plan',
    public_name: 'Synthetic Next Plan',
    currency: '',
    externally_managed: false,
    is_contract: false,
    sets: null
  },
  product,
  current_period_start: '2026-11-01T00:00:00Z',
  current_period_end: '2026-12-01T00:00:00Z'
};

const objectProductsNextRatePlan = {
  rate_plan: subscription.rate_plan,
  component_values: [{ name: 'synthetic-component', value: 1 }],
  price: 10,
  frequency: 'quarterly',
  product
};

const trial = {
  id: 1,
  rate_plan: 'free',
  status: 'NOT_ELIGIBLE',
  days_left: 0,
  is_on_grace_period: ''
};

describe('Subscription', () => {
  it.each(['quarterly', 'semi-annually'])(
    'accepts %s billing for current and pending plans',
    frequency => {
      const response = {
        ...subscription,
        frequency,
        next_rate_plan: { ...objectProductsNextRatePlan, frequency }
      };

      expect(Subscription.assertDecode(response)).toEqual(response);
    }
  );

  it.each(['Paid', 'Cancelled', 'AwaitingPayment', 'Expired', 'Trial', 'Unknown', 'deleted'])(
    'accepts the Billing subscription state %s',
    state => {
      const response = { ...subscription, state };

      expect(Subscription.assertDecode(response)).toEqual(response);
    }
  );

  it('accepts a legacy pending plan with empty currency and omitted frequency, components, and scope', () => {
    const response = { ...subscription, next_rate_plan: legacyNextRatePlan };

    expect(Subscription.assertDecode(response)).toEqual(response);
  });

  it('accepts an object-products pending plan with frequency and components', () => {
    const response = { ...subscription, next_rate_plan: objectProductsNextRatePlan };

    expect(Subscription.assertDecode(response)).toEqual(response);
  });

  it.each(['OFFERED', 'ACTIVE', 'EXPIRED', 'CANCELLED', 'CONVERTED', 'COMPLETE', 'NOT_ELIGIBLE'])(
    'accepts the supported trial status %s',
    status => {
      const response = { ...subscription, trial: { ...trial, status } };

      expect(Subscription.assertDecode(response)).toEqual(response);
    }
  );

  it.each(['synthetic-unsupported-frequency', null, 6, undefined])(
    'rejects an unsupported or malformed frequency %s',
    frequency => {
      expect(() => Subscription.assertDecode({ ...subscription, frequency })).toThrow(/frequency/);
    }
  );

  it.each(['synthetic-unsupported-frequency', null, 6])(
    'rejects an unsupported or malformed pending frequency %s',
    frequency => {
      expect(() =>
        Subscription.assertDecode({
          ...subscription,
          next_rate_plan: { ...legacyNextRatePlan, frequency }
        })
      ).toThrow(/^Assertion failed at: next_rate_plan\.\d+\.frequency/);
    }
  );

  it.each(['synthetic-unsupported-state', null, 1])(
    'rejects an unsupported or malformed state %s',
    state => {
      expect(() => Subscription.assertDecode({ ...subscription, state })).toThrow(/state/);
    }
  );

  it.each(['EUR', null, undefined])(
    'rejects an unsupported or missing pending rate plan currency %s',
    currency => {
      expect(() =>
        Subscription.assertDecode({
          ...subscription,
          next_rate_plan: {
            ...legacyNextRatePlan,
            rate_plan: { ...legacyNextRatePlan.rate_plan, currency }
          }
        })
      ).toThrow(/^Assertion failed at: next_rate_plan\.\d+\.rate_plan\.currency/);
    }
  );

  it('rejects a pending plan without a rate plan ID', () => {
    const { id: _id, ...ratePlan } = legacyNextRatePlan.rate_plan;

    expect(() =>
      Subscription.assertDecode({
        ...subscription,
        next_rate_plan: { ...legacyNextRatePlan, rate_plan: ratePlan }
      })
    ).toThrow(/^Assertion failed at: next_rate_plan\.\d+\.rate_plan\.id/);
  });

  it('rejects an empty current rate plan currency', () => {
    const response = {
      ...subscription,
      rate_plan: { ...subscription.rate_plan, currency: '' }
    };

    expect(() => Subscription.assertDecode(response)).toThrow(
      /^Assertion failed at: rate_plan\.currency/
    );
  });

  it('rejects a current rate plan without scope', () => {
    const { scope: _scope, ...ratePlan } = subscription.rate_plan;
    const response = { ...subscription, rate_plan: ratePlan };

    expect(() => Subscription.assertDecode(response)).toThrow(
      /^Assertion failed at: rate_plan\.scope/
    );
  });

  it('rejects an unsupported pending rate plan scope', () => {
    const response = {
      ...subscription,
      next_rate_plan: {
        ...legacyNextRatePlan,
        rate_plan: { ...legacyNextRatePlan.rate_plan, scope: 'synthetic-scope' }
      }
    };

    expect(() => Subscription.assertDecode(response)).toThrow(
      /^Assertion failed at: next_rate_plan\.\d+\.rate_plan\.scope/
    );
  });

  it.each(['synthetic-unsupported-status', null, 1, undefined])(
    'rejects an unsupported or malformed trial status %s',
    status => {
      expect(() =>
        Subscription.assertDecode({ ...subscription, trial: { ...trial, status } })
      ).toThrow(/trial.*status/);
    }
  );
});

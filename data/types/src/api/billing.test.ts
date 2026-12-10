import { describe, expect, it } from 'vitest';

import { PaymentMethod } from './billing';

describe('PaymentMethod', () => {
  it('accepts a payment method without last four digits', () => {
    expect(
      PaymentMethod.is({
        id: 'payment-method-without-last-four',
        type: 'PAYPAL'
      })
    ).toBe(true);
  });
});

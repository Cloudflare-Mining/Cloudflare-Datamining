import { describe, expect, it } from 'vitest';

import { Entitlement } from './entitlement';

const entitlement = {
  id: 'feature.enabled',
  created_date: '',
  edited_date: '',
  deleted_date: ''
};

describe('Entitlement', () => {
  it.each([
    { type: 'bool', value: true },
    { type: 'max_count', value: 5 },
    { type: 'range', value: { min: 1, max: 5 } },
    { type: 'enum_number', value: [1, 5] },
    { type: 'string', value: 'synthetic-cohort' }
  ])('accepts the gateway-proxy $type allocation', allocation => {
    expect(Entitlement.is({ ...entitlement, allocation })).toBe(true);
  });

  it.each([
    { type: 'bool', value: 'invalid' },
    { type: 'string', value: 5 },
    { type: 'unknown', value: true }
  ])('rejects malformed allocation %j', allocation => {
    expect(Entitlement.is({ ...entitlement, allocation })).toBe(false);
  });
});

import { describe, expect, it } from 'vitest';

import { Domain } from './domain';

const baseDomain = {
  available: true,
  name: 'example.test'
};

const nullableStringFields = [
  'created_at',
  'created_registrar',
  'expires_at',
  'payment_expires_at',
  'registry_statuses',
  'updated_registrar'
] as const;

const nullableBooleanFields = ['auto_renew'] as const;

describe('Domain', () => {
  it('accepts domains that omit nullable fields', () => {
    expect(Domain.is(baseDomain)).toBe(true);
  });

  it.each(nullableStringFields)('accepts a string for %s', field => {
    expect(Domain.is({ ...baseDomain, [field]: 'value' })).toBe(true);
  });

  it.each(nullableStringFields)('accepts null for %s', field => {
    expect(Domain.is({ ...baseDomain, [field]: null })).toBe(true);
  });

  it.each(nullableStringFields)('rejects invalid values for %s', field => {
    expect(Domain.is({ ...baseDomain, [field]: 1 })).toBe(false);
  });

  it.each(nullableBooleanFields)('accepts a boolean for %s', field => {
    expect(Domain.is({ ...baseDomain, [field]: true })).toBe(true);
  });

  it.each(nullableBooleanFields)('accepts null for %s', field => {
    expect(Domain.is({ ...baseDomain, [field]: null })).toBe(true);
  });

  it.each(nullableBooleanFields)('rejects invalid values for %s', field => {
    expect(Domain.is({ ...baseDomain, [field]: 'true' })).toBe(false);
  });
});

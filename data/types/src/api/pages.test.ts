import { describe, expect, it } from 'vitest';

import { DeploymentSkipReason } from './pages';

describe('DeploymentSkipReason', () => {
  it('accepts the superseded queued build reason', () => {
    expect(DeploymentSkipReason.is('superseded_queued_build')).toBe(true);
  });

  it('remains strict for unknown skip reasons', () => {
    expect(DeploymentSkipReason.is('unknown_skip_reason')).toBe(false);
  });
});

import type { Overwrite, RequiredKeys } from '../../utils';

import type { SensitivityLevels, RulesetPhase } from './fields';
import type { AccountEntrypointType, ActionParameterOverride, RuleBase } from './utils';

export type OverrideRule = RequiredKeys<RuleBase<ActionParameterOverride>, 'id'> & {
  index: number;
  categories: Array<string>;
  category: string;
  allowed_override_actions?: Array<string>;
  score_threshold?: number;
  sensitivity_level: SensitivityLevels;
};

export type RulesetOverride = Overwrite<
  AccountEntrypointType<RulesetPhase, OverrideRule>,
  { rules: Array<OverrideRule>; enabled?: boolean }
> & { hasMigratedRules?: boolean };

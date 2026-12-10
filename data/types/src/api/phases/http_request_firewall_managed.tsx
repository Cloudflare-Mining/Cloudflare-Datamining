import type { Overwrite } from '../../utils';

import type { RulesetPhase } from './fields';
import type { OverrideRule } from './override';
import type { RuleBase, RulesetBase } from './utils';

export type ManagedExecuteRule = OverrideRule;

export type ManagedExecuteRuleset = RulesetBase<RulesetPhase.HttpRequestFirewallManaged> & {
  rules?: Array<ManagedExecuteRule>;
};

export type ActionParameterSkip = {
  id: string;
  rules?: {
    [key: string]: Array<string>;
  };
  ruleset?: string;
  rulesets?: Array<string>;
};

export type ManagedSkipRule = RuleBase<ActionParameterSkip> & {
  logging: { enabled: boolean };
  categories: Array<string>;
};

export type ManagedSkipRuleset = RulesetBase<RulesetPhase.HttpRequestFirewallManaged> & {
  rules?: Array<ManagedSkipRule | ManagedExecuteRule>;
};

export type ManagedRuleset = ManagedExecuteRuleset | ManagedSkipRuleset;

export type ManagedRule = Overwrite<ManagedSkipRule | ManagedExecuteRule, { id: string }>;

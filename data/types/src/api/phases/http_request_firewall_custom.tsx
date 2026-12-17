import type { ElementType } from '../account';

import type { BypassProducts, ContentType, RulesetPhase } from './fields';
import type { RulesetPhaseType } from './utils';

export type CustomActionParameters = {
  id: string;
  ruleset?: 'current';
  phase?: 'current';
  phases?: Array<RulesetPhase>;
  products?: Array<BypassProducts>;
  response: {
    status_code: number;
    content: string;
    content_type: ContentType;
    headers?: Array<{ name: string; value?: string; expression?: string }>;
  };
};

export type CustomRuleset = RulesetPhaseType<
  RulesetPhase.HttpRequestFirewallCustom,
  CustomActionParameters
>;
export type CustomRule = ElementType<CustomRuleset['rules']>;

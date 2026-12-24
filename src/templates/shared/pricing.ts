import type { StudioTemplate } from '../../types';

const subscriptionIndustries = new Set<StudioTemplate['industry']>([
  'saas-ai', 'fintech', 'fitness', 'media-creator', 'cybersecurity',
]);

export function hasSubscriptionPricing(template: StudioTemplate) {
  return subscriptionIndustries.has(template.industry);
}

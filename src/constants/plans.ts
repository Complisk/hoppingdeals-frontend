// Campaign plan facts shown on the Business Portal, the plan page and the
// promotion builder. Live prices come from /subscription-template; these are
// the same values used when that request is unavailable.

import type { SubscriptionTemplate } from "@/services/subscriptionTemplateService";

/** Price of adding one state on top of a campaign plan (mirrors the API). */
export const STATE_UPGRADE_PRICE = 500;
export const CAMPAIGN_DAYS_PER_MONTH = 30;

export interface CampaignPlan {
  id: string;
  name: string;
  price: number;
  cities: number;
  states: number;
  durationDays: number;
  recommended: boolean;
}

const plan = (
  id: string,
  name: string,
  price: number,
  cities: number,
  recommended = false,
): CampaignPlan => ({
  id,
  name,
  price,
  cities,
  states: 0,
  durationDays: CAMPAIGN_DAYS_PER_MONTH,
  recommended,
});

export const DEFAULT_CAMPAIGN_PLANS: CampaignPlan[] = [
  plan("starter", "Starter", 100, 1),
  plan("professional", "Professional", 250, 3, true),
  plan("enterprise", "Enterprise", 500, 8),
];

export const getDurationDays = (durationMonths?: number | null) =>
  Math.max(1, Number(durationMonths || 1)) * CAMPAIGN_DAYS_PER_MONTH;

export const toCampaignPlans = (
  templates: SubscriptionTemplate[],
): CampaignPlan[] => {
  const active = (templates || [])
    .filter((template) => template.isActive !== false)
    .sort((a, b) => Number(a.price) - Number(b.price));
  const recommendedIndex =
    active.findIndex((template) => /professional/i.test(template.name)) >= 0
      ? active.findIndex((template) => /professional/i.test(template.name))
      : active.length === 3
        ? 1
        : -1;

  return active.map((template, index) => ({
    id: template.id,
    name: template.name,
    price: Number(template.price),
    cities: Number(template.freeCities || 0),
    states: Number(template.freeStates || 0),
    durationDays: getDurationDays(template.durationMonths),
    recommended: index === recommendedIndex,
  }));
};

export const formatPrice = (value: number) =>
  `$${Number(value || 0).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

export const formatUsd = (value: number) => `${formatPrice(value)} USD`;

export const pluralize = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

export const getPlanFeatures = (
  details: Pick<CampaignPlan, "cities" | "states" | "durationDays">,
): string[] => [
  `One active ${details.durationDays}-day promotion, editable throughout the campaign`,
  `Target ${pluralize(details.cities, "city", "cities")}`,
  ...(details.states > 0
    ? [`Includes ${pluralize(details.states, "state", "states")} of statewide targeting`]
    : []),
  "Real-time Analytics Dashboard",
  "Schedule your campaign in advance",
];

/** Features that are announced but not part of any plan yet. */
export const COMING_SOON_FEATURES = ["QR code scan tracking"];

export const REFUND_POLICY_SUMMARY =
  "Plan fees are billed in advance. Refunds, if any, follow the cancellation policy in effect when you buy.";

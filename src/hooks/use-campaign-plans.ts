"use client";
import { useEffect, useState } from "react";
import {
  DEFAULT_CAMPAIGN_PLANS,
  toCampaignPlans,
  type CampaignPlan,
} from "@/constants/plans";
import { useSubscriptionTemplateService } from "@/services/subscriptionTemplateService";

/** Live campaign plans, with the published defaults while loading or offline. */
export function useCampaignPlans(): CampaignPlan[] {
  const { getAllTemplates } = useSubscriptionTemplateService();
  const [plans, setPlans] = useState<CampaignPlan[]>(DEFAULT_CAMPAIGN_PLANS);

  useEffect(() => {
    let cancelled = false;
    getAllTemplates()
      .then((templates) => {
        const live = toCampaignPlans(templates);
        if (!cancelled && live.length) setPlans(live);
      })
      .catch(() => {
        // Keep the published defaults.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return plans;
}

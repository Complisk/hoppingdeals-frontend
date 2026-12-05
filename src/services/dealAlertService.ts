"use client";
import fetchData from "@/utils/apiAction";
import { extractErrorMessage } from "@/utils/errorHandler";

export interface DealAlertSettings {
  city: string;
  stateCode?: string | null;
  stateName?: string | null;
  countryCode?: string | null;
  enabled: boolean;
  lastSentAt?: string | null;
}

const request = async (url: string, options: Record<string, unknown>) => {
  const { response, error } = await fetchData(url, options, () => {}, "user");
  if (error) throw new Error(extractErrorMessage(error));
  return response;
};

export const getDealAlerts = async (): Promise<DealAlertSettings | null> =>
  (await request("/users/deal-alerts", { method: "GET" }))?.data ?? null;

export const saveDealAlerts = async (
  payload: Partial<DealAlertSettings> & { enabled: boolean },
): Promise<DealAlertSettings | null> =>
  (await request("/users/deal-alerts", { method: "PUT", data: payload }))?.data ?? null;

export const unsubscribeDealAlerts = async (token: string) =>
  request("/deal-alerts/unsubscribe", { method: "POST", data: { token } });

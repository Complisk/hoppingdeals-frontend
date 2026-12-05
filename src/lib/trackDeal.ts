// Shopper engagement shown on the business dashboard. A "view" is a deal being
// opened; a "click" is a shopper following it to the business website. Counting is
// best effort: a failed request must never interrupt the shopper.
export const trackDeal = (promotionId: string | undefined, event: "view" | "click") => {
  if (!promotionId) return;
  fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/promotions/${encodeURIComponent(promotionId)}/${event}`,
    { method: "POST", keepalive: true },
  ).catch(() => {});
};

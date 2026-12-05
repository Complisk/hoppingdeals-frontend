import type { Metadata } from "next";
import OnlineDeals from "@/views/OnlineDeals";
import { SITE_URL } from "@/lib/seo";

const description = "Coupons and promotions from online businesses, available anywhere.";

export const metadata: Metadata = {
  title: "Online Deals",
  description,
  alternates: { canonical: "/online-deals" },
  openGraph: {
    title: "Online Deals",
    description,
    url: `${SITE_URL}/online-deals`,
    siteName: "Hopping Deals",
    type: "website",
  },
};

export default function OnlineDealsPage() {
  return <OnlineDeals />;
}

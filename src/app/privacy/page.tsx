import type { Metadata } from "next";
import Privacy from "@/views/Privacy";
import { SITE_URL } from "@/lib/seo";

const description = "How Hopping Deals handles personal data and cookies.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy",
    description,
    url: `${SITE_URL}/privacy`,
    siteName: "Hopping Deals",
    type: "website",
  },
};

export default function PrivacyPage() {
  return <Privacy />;
}

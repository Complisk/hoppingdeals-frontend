import type { Metadata } from "next";
import AdminBusinessTagging from "@/views/admin/AdminBusinessTagging";

export const metadata: Metadata = {
  title: "Business Recommendations",
  robots: { index: false, follow: false },
};

export default function AdminBusinessTaggingPage() {
  return <AdminBusinessTagging />;
}

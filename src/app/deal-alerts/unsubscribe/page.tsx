import type { Metadata } from "next";
import { Suspense } from "react";
import DealAlertsUnsubscribe from "@/views/DealAlertsUnsubscribe";
import PageLoader from "@/app/_components/Loader";

export const metadata: Metadata = {
  title: "Stop Deal Alerts",
  robots: { index: false, follow: false },
};

export default function UnsubscribePage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <DealAlertsUnsubscribe />
    </Suspense>
  );
}

"use client";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Header from "@/components/homePage/Header";
import Footer from "@/components/homePage/Footer";
import { Button } from "@/components/ui/button";
import { unsubscribeDealAlerts } from "@/services/dealAlertService";

// Confirms with a click, so email scanners that open links change nothing.
const DealAlertsUnsubscribe = () => {
  const token = useSearchParams().get("token") || "";
  const [state, setState] = useState<"idle" | "saving" | "done" | "error">("idle");

  const confirm = async () => {
    setState("saving");
    try {
      await unsubscribeDealAlerts(token);
      setState("done");
    } catch {
      setState("error");
    }
  };

  return (
    <>
      <Header />
      <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center px-4 py-16">
        <div className="hd-panel space-y-4 p-8 text-center">
          <h1 className="text-2xl text-white">
            {state === "done" ? "Deal Alerts Are Off" : "Stop Deal Alerts"}
          </h1>
          <p className="text-sm text-foreground/80" aria-live="polite">
            {state === "done"
              ? "You will not receive any more deal alert emails. You can turn them back on from your profile."
              : state === "error"
                ? "This link did not work. Log in and turn alerts off from your profile."
                : !token
                  ? "This link is incomplete. Log in and turn alerts off from your profile."
                  : "Confirm that you no longer want emails about new deals in your city."}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {token && state !== "done" ? (
              <Button onClick={confirm} disabled={state === "saving"}>
                {state === "saving" ? "Turning Off..." : "Turn Off Deal Alerts"}
              </Button>
            ) : null}
            <Button asChild variant="outline">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default DealAlertsUnsubscribe;

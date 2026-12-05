"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/homePage/Header";
import Footer from "@/components/homePage/Footer";
import PageHero from "@/components/public/PageHero";
import PromotionCard from "@/components/public/PromotionCard";
import fetchData from "@/utils/apiAction";

// Deals from online businesses, shown wherever the shopper is.
const OnlineDeals = () => {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [promotions, setPromotions] = useState<any[]>([]);

  const load = useCallback(async () => {
    setState("loading");
    const { response, error } = await fetchData("/promotions?online=true&limit=48", {
      method: "GET",
    });
    if (error || !response) return setState("error");
    setPromotions(response.promotions || []);
    setState("ready");
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <PageHero
          scene="ideas"
          title="Online Deals"
          description="Offers from online businesses you can use from anywhere."
          crumbs={[{ label: "Home", href: "/" }, { label: "Online Deals" }]}
        />
        <section className="mx-auto max-w-7xl px-3 py-10 sm:px-6 lg:px-8">
          {state === "loading" ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-64 animate-pulse rounded-[14px] bg-secondary/60" />
              ))}
            </div>
          ) : state === "error" ? (
            <div className="hd-empty">
              <p className="font-medium text-foreground">We couldn’t load online deals.</p>
              <button
                type="button"
                onClick={load}
                className="text-sm font-semibold text-gold underline-offset-4 hover:underline"
              >
                Try Again
              </button>
            </div>
          ) : promotions.length === 0 ? (
            <div className="hd-empty">
              <p className="font-medium text-foreground">No online deals available yet.</p>
              <p className="max-w-sm text-sm text-muted-foreground">
                New online promotions are coming soon.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm font-semibold">
                <Link href="/" className="text-gold underline-offset-4 hover:underline">
                  Browse Local Deals
                </Link>
                <Link
                  href="/business/visitor"
                  className="text-gold underline-offset-4 hover:underline"
                >
                  List an Online Business
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
              {promotions.map((promotion) => (
                <PromotionCard key={promotion.id} promotion={promotion} />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
};

export default OnlineDeals;

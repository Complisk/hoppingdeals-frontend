"use client";
import { useCallback, useState } from "react";
import CategoryCarousel, { type CarouselStatus } from "./CategoryCarousel";
import NoDealsState from "./NoDealsState";

// Module-level so the arrays keep a stable identity between renders
// (the carousel refetches whenever its filters change).
const SECTIONS = [
  {
    title: "Featured Deals",
    excludeCategories: ["general-merchandise-store", "online-shopping", "shopping", "retail"],
  },
  {
    title: "Food & Drinks",
    href: "/category/restaurants",
    categories: ["restaurants", "coffee-&-tea", "food"],
  },
  {
    title: "Beauty & Spas",
    href: "/category/beauty-&-spas",
    categories: ["beauty-&-spas"],
  },
  {
    title: "Shopping & Products",
    href: "/category/shopping",
    categories: ["general-merchandise-store", "online-shopping", "shopping", "retail"],
  },
];

export default function HomeDealSections() {
  const [statuses, setStatuses] = useState<Record<string, CarouselStatus>>({});

  const handleStatus = useCallback((title: string, status: CarouselStatus) => {
    setStatuses((current) =>
      current[title] === status ? current : { ...current, [title]: status },
    );
  }, []);

  const values = SECTIONS.map((section) => statuses[section.title] ?? "loading");
  const nothingToShow = values.every((s) => s === "empty" || s === "error");
  const anyError = values.includes("error");

  return (
    <>
      {SECTIONS.map((section) => (
        <CategoryCarousel
          key={section.title}
          {...section}
          hideWhenEmpty
          hideError={nothingToShow}
          onStatusChange={handleStatus}
        />
      ))}

      {nothingToShow ? (
        <section className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-6 md:py-10 lg:px-8">
          <h2 className="sr-only">Local Deals</h2>
          {anyError ? (
            <div className="hd-empty">
              <p className="font-medium text-foreground">
                We couldn’t load deals right now.
              </p>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("locationChanged"))}
                className="text-sm font-semibold text-gold underline-offset-4 hover:underline"
              >
                Try Again
              </button>
            </div>
          ) : (
            <NoDealsState />
          )}
        </section>
      ) : null}
    </>
  );
}

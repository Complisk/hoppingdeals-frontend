"use client";
import Link from "next/link";
import { MapPin, Search, Store, Heart } from "lucide-react";
import HowItWorks from "@/components/public/HowItWorks";
import FaqList, { type FaqEntry } from "@/components/public/FaqList";

const STEPS = [
  {
    icon: MapPin,
    title: "Choose Your City",
    text: "Set your location in the header to see what is running near you.",
  },
  {
    icon: Search,
    title: "Browse Local Deals",
    text: "Look through promotions by category, or search the business directory. No account is needed.",
  },
  {
    icon: Store,
    title: "Redeem With the Business",
    text: "Show the deal at the business, or follow the instructions in the promotion.",
  },
  {
    icon: Heart,
    title: "Save and Recommend",
    text: "With a free account you can save deals, recommend businesses and get new deals by email.",
  },
];

const link = "font-medium text-gold underline-offset-4 hover:underline";

const FAQ: FaqEntry[] = [
  {
    question: "Do I need an account?",
    answer: (
      <>
        No. Anyone can browse deals and the directory.{" "}
        <Link href="/auth/register" className={link}>
          Create a free account
        </Link>{" "}
        to save deals, recommend businesses and turn on deal alerts.
      </>
    ),
  },
  {
    question: "How do I redeem a deal?",
    answer:
      "You redeem directly with the business that posted it. Show the promotion when you visit, or follow the instructions written on it. Each business sets its own terms and dates, so check them before you go.",
  },
  {
    question: "Does Hopping Deals take my payment?",
    answer:
      "No. You pay the business directly. Hopping Deals does not charge commissions on customer purchases.",
  },
  {
    question: "What if there are no deals in my city yet?",
    answer: (
      <>
        Explore another city, browse{" "}
        <Link href="/online-deals" className={link}>
          online deals
        </Link>
        , or recommend a local business from your profile, so we can invite the
        merchant to run a promotion.
      </>
    ),
  },
];

const ShopperGuide = () => (
  <div className="mx-auto w-full max-w-7xl space-y-12 px-3 pt-12 sm:px-6 lg:px-8">
    <HowItWorks
      id="how-it-works"
      title="How It Works for Shoppers"
      steps={STEPS}
    >
      <p className="mt-5 text-sm text-foreground/80">
        Own a business?{" "}
        <Link href="/business/visitor#how-it-works" className={link}>
          See how it works for businesses
        </Link>
        .
      </p>
    </HowItWorks>
    <section aria-labelledby="shopper-faq-title">
      <h2
        id="shopper-faq-title"
        className="mb-6 flex items-center gap-3 text-2xl text-white sm:text-3xl"
      >
        <span className="hd-sparkle" aria-hidden="true" />
        Common Questions
      </h2>
      <FaqList entries={FAQ} />
    </section>
  </div>
);

export default ShopperGuide;

"use client";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Building2,
  Pencil,
  LayoutGrid,
  Calendar,
  Clock,
  Rocket,
  UserPlus,
  Palette,
  CreditCard,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/homePage/Footer";
import { cn } from "@/lib/utils";
import BusinessHeader from "@/components/shared/BusinessHeader";
import { PromotionVisualCard } from "@/components/shared/PromotionVisualCard";
import FaqList, { type FaqEntry } from "@/components/public/FaqList";
import HowItWorks from "@/components/public/HowItWorks";
import { useCampaignPlans } from "@/hooks/use-campaign-plans";
import {
  COMING_SOON_FEATURES,
  REFUND_POLICY_SUMMARY,
  STATE_UPGRADE_PRICE,
  formatPrice,
  formatUsd,
  getPlanFeatures,
  pluralize,
  type CampaignPlan,
} from "@/constants/plans";
import { createTextItem } from "@/lib/promotionText";
import CreatePromotion from "./CreatePromotion";
import Seo from "@/components/seo/Seo";
import { SITE_URL } from "@/lib/seo";
import { SceneBackdrop } from "@/components/art/Scene";

const featureHighlights = [
  {
    icon: Pencil,
    title: "Design Promotions",
    description:
      "Create eye-catching campaigns in minutes using simple, ready-made designs.",
  },
  {
    icon: LayoutGrid,
    title: "Track Results",
    description:
      "Monitor views and clicks and view real-time analytics on your dashboard.",
  },
  {
    icon: Calendar,
    title: "Schedule Campaigns",
    description:
      "Plan ahead by creating campaigns that launch on your chosen start date.",
  },
];

const howItWorksSteps = [
  {
    icon: UserPlus,
    title: "Create or Claim Your Page",
    text: "Add your business for free, or claim it by finding it in the business search.",
  },
  {
    icon: Palette,
    title: "Design Your Promotion",
    text: "Pick a ready-made design or upload your own image, then add your offer in your own words.",
  },
  {
    icon: CreditCard,
    title: "Choose a Campaign Plan",
    text: "Select the plan that matches your reach, pick your cities and set your dates.",
  },
  {
    icon: BarChart3,
    title: "Launch and Track",
    text: "Review everything, launch, and follow views and clicks from your dashboard.",
  },
];

// Illustrations of what the builder produces. These are not real offers.
const samplePromotions = [
  {
    category: "Dining",
    imageUrl: "/promo-templates/dining-table.svg",
    headline: "Taco Tuesday",
    detail: "Two street tacos for the price of one",
    fontFamily: "script",
  },
  {
    category: "Coffee & Tea",
    imageUrl: "/promo-templates/coffee-morning.svg",
    headline: "Morning Treat",
    detail: "Free pastry with any large latte",
    fontFamily: "serif",
  },
  {
    category: "Automotive",
    imageUrl: "/promo-templates/auto-garage.svg",
    headline: "Oil Change Week",
    detail: "Full synthetic, tire rotation included",
    fontFamily: "condensed",
  },
];

const buildFaq = (plans: CampaignPlan[]): FaqEntry[] => [
  {
    question: "How much does a campaign cost?",
    answer: `${plans
      .map(
        (plan) =>
          `${plan.name} is ${formatUsd(plan.price)} for up to ${pluralize(plan.cities, "city", "cities")}`,
      )
      .join("; ")}. Each is a flat fee per campaign. A statewide upgrade is ${formatUsd(STATE_UPGRADE_PRICE)} per state, in addition to your plan.`,
  },
  {
    question: "How long does a campaign last?",
    answer:
      "A campaign runs for up to 30 days, beginning on your selected start date. Your plan period starts when you buy it, so your promotion’s start and end dates need to fall inside that period.",
  },
  {
    question: "Can I edit my promotion after it launches?",
    answer:
      "Yes. You can update the design, text, schedule and cities during the campaign, within your plan’s city limit.",
  },
  {
    question: "How does geographic targeting work?",
    answer:
      "You choose the cities where customers see your promotion, and each plan includes a set number of them. A statewide upgrade shows your promotion across an entire state.",
  },
  {
    question: "What analytics do I get?",
    answer:
      "Your dashboard shows your promotions and how many are running, how many times each deal was opened, how many shoppers clicked through to your website, and who recommended your business. QR code scan tracking is coming soon.",
  },
  {
    question: "Can I cancel or get a refund?",
    answer: (
      <>
        You can deactivate a promotion from your dashboard at any time.{" "}
        {REFUND_POLICY_SUMMARY}{" "}
        <Link href="/terms" className="text-gold underline underline-offset-4">
          Read the Terms of Service
        </Link>{" "}
        (section 7) or use Contact Support in the footer.
      </>
    ),
  },
  {
    question: "Do I need an account?",
    answer:
      "You can try the promotion builder on this page without one. To launch, you need a free business page and a campaign plan.",
  },
  {
    question: "How do customers redeem my offer?",
    answer:
      "Customers see your promotion on Hopping Deals and redeem it directly with you. Say how in your promotion, for example “Show this deal at the counter,” and include any conditions.",
  },
];

const BusinessVisitor = () => {
  const plans = useCampaignPlans();
  const comparisonRows: [string, (plan: CampaignPlan) => string][] = [
    ["Price per Campaign", (plan) => formatUsd(plan.price)],
    ["Cities Included", (plan) => String(plan.cities)],
    ["Campaign Length", (plan) => `Up to ${plan.durationDays} days`],
    ["Active Promotions", () => "1"],
    ["Editing During the Campaign", () => "Included"],
    ["Real-time Analytics Dashboard", () => "Included"],
    ["Advance Scheduling", () => "Included"],
    ["Statewide Upgrade", () => `+${formatPrice(STATE_UPGRADE_PRICE)} per state`],
    ["QR Code Scan Tracking", () => "Coming soon"],
  ];

  return (
    <div className="bv-dark relative isolate min-h-screen overflow-x-clip text-white">
      <Seo
        title="Promotion Marketing for Local Businesses"
        description="Launch geo-targeted local promotions, schedule campaigns, and track results with the Hopping Deals business marketing platform."
        pathname="/business/visitor"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Hopping Deals promotion platform",
          provider: {
            "@type": "Organization",
            name: "Hopping Deals",
            url: SITE_URL,
          },
          areaServed: "US",
          description:
            "A promotion marketing platform for businesses that want to publish local offers and measure campaign performance.",
        }}
      />
      <BusinessHeader overlay />

      {/* Hero: the same moon horizon as the shopper home page */}
      <section className="relative isolate overflow-hidden border-b border-white/10 px-4 pb-28 pt-36 sm:pb-36 sm:pt-44">
        <SceneBackdrop name="launch" />
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
          <h1 className="text-4xl leading-[1.05] text-white drop-shadow-[0_4px_16px_rgb(0_0_0/0.6)] md:text-6xl">
            Grow Your Business with Local Promotions
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
            Run a 30-day promotion for a flat fee, target the cities your
            customers live in, and track views and clicks. No design skills
            required, no bidding for ad space, no peak-time surcharges.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl" className="h-auto min-h-14 whitespace-normal py-3 text-center">
              <Link href="/business/register">
                Create or Claim Your Free Business Page
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="glass"
              size="xl"
              onClick={() => {
                document
                  .getElementById("create-promotion")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Try the Builder
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-white/80">
            {[
              "Flat fee per campaign",
              "No bidding for ad space",
              "No sales commissions",
            ].map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-gold" />
                {item}
              </li>
            ))}
          </ul>
          </div>
        </div>
      </section>

      <main className="relative z-10 mx-auto max-w-7xl px-4 pb-16">
        {/* Pricing: each campaign plan is a pass with a tear-off stub */}
        <section
          id="pricing"
          aria-labelledby="pricing-title"
          className="-mt-16 scroll-mt-24"
        >
          <h2 id="pricing-title" className="sr-only">
            Campaign Plans
          </h2>
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 md:flex-row md:items-end md:justify-center md:gap-6 lg:gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  "hd-ticket-frame w-full max-w-sm",
                  plan.recommended && "z-10 md:-translate-y-4",
                )}
              >
                <div
                  className={cn(
                    "hd-ticket-card flex flex-col border",
                    plan.recommended ? "border-gold/50" : "border-border",
                  )}
                  style={{ ["--tear" as string]: "7.5rem" }}
                >
                  <div
                    className={cn(
                      "flex h-[7.5rem] flex-col items-center justify-center text-center",
                      plan.recommended
                        ? "bg-[linear-gradient(135deg,hsl(358_88%_58%),hsl(350_80%_42%))]"
                        : "bg-[linear-gradient(135deg,hsl(226_50%_20%),hsl(228_50%_15%))]",
                    )}
                  >
                    {plan.recommended ? (
                      <span className="mb-2 rounded-full bg-gold px-3 py-0.5 text-xs font-bold text-gold-foreground">
                        Recommended
                      </span>
                    ) : null}
                    <p className="font-display text-2xl font-semibold text-white">
                      {plan.name}
                    </p>
                    <p className="text-sm text-white/85">
                      {plan.durationDays}-day campaign
                    </p>
                  </div>

                  <div className="hd-ticket-tear" aria-hidden="true" />

                  <div className="flex flex-grow flex-col p-7">
                    <div className="text-center">
                      <p className="font-display text-5xl font-bold text-white">
                        {formatPrice(plan.price)}
                        <span className="ml-2 align-middle font-sans text-base font-semibold text-white/75">
                          USD
                        </span>
                      </p>
                      <p className="mt-2 text-sm text-gold">
                        Flat fee per campaign.
                      </p>
                    </div>

                    <ul className="my-8 space-y-4">
                      {getPlanFeatures(plan).map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <span className="text-sm leading-relaxed text-foreground/90">
                            {feature}
                          </span>
                        </li>
                      ))}
                      {COMING_SOON_FEATURES.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                          <span className="text-sm leading-relaxed text-muted-foreground">
                            Coming soon: {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      asChild
                      size="lg"
                      variant={plan.recommended ? "hero" : "outline"}
                      className="mt-auto w-full"
                    >
                      <Link href="/business/register">Choose {plan.name}</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Statewide upgrade */}
          <div className="hd-panel mx-auto mt-12 max-w-2xl p-6 text-center">
            <p className="flex flex-wrap items-center justify-center gap-3 text-lg font-semibold text-white">
              <span>Statewide Upgrade</span>
              <span className="rounded-lg border border-gold/35 bg-gold/10 px-3 py-1 text-base font-bold text-gold">
                +{formatUsd(STATE_UPGRADE_PRICE)} per state
              </span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-foreground/80">
              This is an add-on, not a standalone plan: it is charged in addition
              to your campaign plan and runs for the same campaign. It is useful
              for online businesses that want a wider audience.
            </p>
          </div>
        </section>

        {/* Plan comparison */}
        <section aria-labelledby="compare-title" className="mx-auto mt-20 max-w-6xl">
          <h2 id="compare-title" className="flex items-center gap-3 text-2xl text-white sm:text-3xl">
            <span className="hd-sparkle" aria-hidden="true" />
            Compare Plans
          </h2>
          <div className="hd-panel mt-8 overflow-x-auto">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="p-4 font-semibold text-muted-foreground">
                    What You Get
                  </th>
                  {plans.map((plan) => (
                    <th key={plan.id} scope="col" className="p-4 font-display text-base font-semibold text-white">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map(([label, value]) => (
                  <tr key={label} className="border-b border-border last:border-b-0">
                    <th scope="row" className="p-4 font-medium text-foreground/80">
                      {label}
                    </th>
                    {plans.map((plan) => (
                      <td key={plan.id} className="p-4 text-white">
                        {value(plan)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mx-auto mt-24 max-w-6xl">
          <HowItWorks
            id="how-it-works"
            title="How It Works for Businesses"
            steps={howItWorksSteps}
          />
        </div>

        {/* Sample promotions */}
        <section aria-labelledby="samples-title" className="mx-auto mt-24 max-w-6xl">
          <h2 id="samples-title" className="flex items-center gap-3 text-2xl text-white sm:text-3xl">
            <span className="hd-sparkle" aria-hidden="true" />
            Sample Promotions
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-foreground/80">
            Examples made with the builder to show what a finished promotion can
            look like. They are samples, not real offers.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {samplePromotions.map((sample) => (
              <figure key={sample.category} className="hd-panel overflow-hidden">
                <PromotionVisualCard
                  imageUrl={sample.imageUrl}
                  className="aspect-[4/3] w-full"
                  text={[
                    createTextItem({
                      id: `${sample.category}-headline`,
                      content: sample.headline,
                      fontFamily: sample.fontFamily,
                      fontSize: "34",
                      y: 43,
                    }),
                    createTextItem({
                      id: `${sample.category}-detail`,
                      content: sample.detail,
                      fontSize: "16",
                      bold: false,
                      y: 61,
                    }),
                  ]}
                >
                  <span className="absolute left-3 top-3 z-40 rounded-full bg-[rgb(2_4_10/0.75)] px-3 py-1 text-xs font-bold text-gold">
                    Sample
                  </span>
                </PromotionVisualCard>
                <figcaption className="p-4 text-sm font-medium text-foreground/80">
                  {sample.category}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* What you can do */}
        <section className="mx-auto mt-24 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          {featureHighlights.map((feature) => (
            <div key={feature.title} className="hd-panel flex flex-col gap-4 p-7">
              <span className="hd-icon-tile">
                <feature.icon className="h-5 w-5" />
              </span>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Free page CTA */}
        <section className="hd-panel relative mx-auto mt-16 max-w-6xl overflow-hidden p-8 text-center sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/2 h-56 w-[34rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
          />
          <div className="relative mx-auto max-w-xl space-y-4">
            <span className="hd-icon-tile mx-auto">
              <Building2 className="h-5 w-5" />
            </span>
            <h2 className="text-2xl text-white sm:text-3xl">
              Not Ready to Run a Promotion Yet?
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Create or claim your business page for free and practice by
              designing banner templates. When you’re ready, choose a campaign
              plan and launch your promotion.
            </p>
            <Button asChild variant="hero" size="lg" className="mt-2 h-auto min-h-12 whitespace-normal py-3 text-center">
              <Link href="/business/register">
                Create or Claim Your Free Business Page
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="mx-auto mt-24 max-w-4xl">
          <h2 id="faq-title" className="mb-8 flex items-center gap-3 text-2xl text-white sm:text-3xl">
            <span className="hd-sparkle" aria-hidden="true" />
            Frequently Asked Questions
          </h2>
          <FaqList entries={buildFaq(plans)} />
        </section>
      </main>

      <div
        id="create-promotion"
        className="relative z-10 mx-auto mt-8 max-w-7xl scroll-mt-24 px-4"
      >
        <CreatePromotion isVisitor={true} />
      </div>

      <Footer />
    </div>
  );
};

export default BusinessVisitor;

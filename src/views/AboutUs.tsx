"use client";
import React from "react";
import Link from "next/link";
import Header from "@/components/homePage/Header";
import Footer from "@/components/homePage/Footer";
import PageHero from "@/components/public/PageHero";
import Seo from "@/components/seo/Seo";
import { SITE_URL } from "@/lib/seo";

const SECTIONS = [
  { id: "mission", label: "Our Mission" },
  { id: "direct", label: "Direct-to-Consumer" },
  { id: "story", label: "Our Story" },
  { id: "shoppers", label: "For Shoppers" },
  { id: "businesses", label: "For Businesses" },
  { id: "different", label: "How We’re Different" },
];

const CAMPAIGN_INCLUDES = [
  "Campaign of up to 30 days, beginning on your selected start date",
  "Real-time analytics for views and clicks",
  "Advance campaign scheduling",
  "Automatic campaign scheduling with customizable start and end times",
  "City-level targeting with an optional statewide upgrade",
  "Promotion builder with text and design controls",
];

const AboutUs = () => {
  return (
    <>
      <Header />

      <div className="min-h-screen flex flex-col">
        <Seo
          title="About Hopping Deals"
          description="Learn how Hopping Deals helps local businesses launch location-based promotions and helps customers discover timely local deals."
          pathname="/about-us"
          structuredData={{
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About Hopping Deals",
            url: `${SITE_URL}/about-us`,
            description:
              "Hopping Deals connects local businesses directly with customers through targeted local promotions and flat-fee campaigns.",
          }}
        />

        <main className="flex-1">
          <PageHero
            scene="observatory"
            title="About Hopping Deals"
            description="Discover local deals directly from business owners, without sales commissions or intermediaries taking a percentage."
            crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
          />
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[14rem_1fr] lg:px-8">
            <nav
              aria-label="On this page"
              className="hidden lg:block"
            >
              <ul className="sticky top-28 space-y-1 border-l border-border text-sm">
                {SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="-ml-px block border-l border-transparent py-1.5 pl-4 text-muted-foreground transition-colors hover:border-gold hover:text-foreground"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <article className="max-w-[68ch] [&_h2]:scroll-mt-28 [&_h2]:text-2xl [&_h2]:text-foreground [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground [&_p]:text-[1.05rem] [&_p]:leading-8 [&_p]:text-foreground/80 [&_section]:mb-14">

              <section>
                <h2 id="mission" className="mb-4">Our Mission</h2>
                <p>
                  Hopping Deals connects local businesses directly with
                  customers. Our mission is to make local advertising simple,
                  affordable, and effective while helping shoppers discover
                  great deals in their communities, matched to their interests
                  and location.
                </p>
              </section>

              <section>
                <h2 id="direct" className="mb-4">
                  The Direct-to-Consumer Advantage
                </h2>
                <p className="mb-4">
                  Every deal you see on Hopping Deals is created by the business
                  owner, for you. Hopping Deals does not charge commissions on
                  customer purchases.
                </p>
                <p>
                  Businesses pay a flat advertising fee for each campaign instead
                  of giving up a share of every sale, so they can put more of
                  their budget into offers worth visiting for.
                </p>
              </section>

              <section>
                <h2 id="story" className="mb-4">Our Story</h2>
                <p>
                  Hopping Deals was born from real-world experience. Our founder,
                  a former business owner, understood the effort and cost it
                  takes to attract new customers. Small local businesses have
                  long wanted a simple, automated way to launch targeted local
                  promotions without the complexity of social media advertising,
                  SEO, or traditional coupon sites. Hopping Deals was created to
                  solve those challenges.
                </p>
              </section>

              <section>
                <h2 id="shoppers" className="mb-4">For Shoppers</h2>
                <h3 className="mb-3 mt-8">
                  Your Local Deals, All in One Place
                </h3>
                <p className="mb-4">
                  Find deals and promotions in your neighborhood, posted by local
                  businesses themselves, so it’s easier to shop smarter and save
                  money.
                </p>
                <h3 className="mb-3 mt-8">
                  Help Grow Your Local Marketplace
                </h3>
                <p>
                  Don’t see your favorite local business? Sign up and use the
                  business recommendation feature in your profile to nominate it.
                  Once a business receives enough recommendations from our
                  community, our team will contact it about bringing its deals to
                  you.
                </p>
              </section>

              <section>
                <h2 id="businesses" className="mb-4">For Businesses</h2>
                <p className="mb-4">
                  We help business owners design, launch, and track 30-day
                  location-based advertising campaigns in the cities and states
                  they choose. No bidding wars and no sales commissions, just a
                  flat fee for each campaign.
                </p>
                <p className="mb-4">
                  Start from a ready-made design or upload your own artwork. Text
                  elements can be added, positioned, resized, and styled.
                  Promotions can then be scheduled for automatic publication.
                </p>
                <p>
                  Every campaign begins with city-level targeting based on your
                  plan. Businesses can reach more customers by expanding their
                  campaign into additional locations, with predictable pricing
                  and the flexibility to reach more customers.{" "}
                  <Link href="/business/visitor#pricing" className="text-gold underline underline-offset-4">
                    See campaign plans
                  </Link>
                  .
                </p>
              </section>

              <section>
                <h2 id="different" className="mb-4">
                  How Hopping Deals Is Different
                </h2>
                <p className="mb-4">
                  You know what you’re paying and how long your promotion runs:
                  up to 30 days, beginning on your selected start date. No
                  percentage of your revenue and no bidding system.
                </p>
                <h3 className="mb-3 mt-8">
                  Every Campaign Includes
                </h3>
                <ul className="hd-panel mb-6 grid gap-3 p-5 text-[1.02rem] text-foreground/85 sm:grid-cols-2">
                  {CAMPAIGN_INCLUDES.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="hd-sparkle mt-1.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <h3 className="mb-3 mt-8">Coming Soon</h3>
                <p>
                  A unique QR code for every promotion, so you can track scans
                  alongside views and clicks. It is not part of any plan yet.
                </p>
              </section>
            </article>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AboutUs;

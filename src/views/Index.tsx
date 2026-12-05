import Link from "next/link";
import Hero from "@/components/homePage/Hero";
import Header from "@/components/homePage/Header";
import Footer from "@/components/homePage/Footer";
import HomeDealSections from "@/components/public/HomeDealSections";
import ShopperGuide from "@/components/public/ShopperGuide";
import { SceneBackdrop } from "@/components/art/Scene";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header overlay />
      <main className="flex-grow">
        <Hero />

        <div className="relative -mt-px">
          <HomeDealSections />

          <ShopperGuide />

          {/* Owner call-to-action */}
          <section className="mx-auto w-full max-w-7xl px-3 pb-4 pt-8 sm:px-6 lg:px-8">
            <div className="relative isolate overflow-hidden rounded-3xl border border-white/10 px-6 py-10 sm:px-10 sm:py-14">
              <SceneBackdrop name="storefront" fade="left" compact />
              <div className="max-w-xl">
                <h2 className="text-2xl text-white sm:text-3xl">
                  Own a local business? Put your deal in front of your neighbors.
                </h2>
                <p className="mt-3 text-base text-white/80">
                  Create a promotion in minutes, reach customers in your chosen
                  cities, and track engagement.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/business/visitor#create-promotion"
                    className="inline-flex h-11 items-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-colors hover:bg-primary-light"
                  >
                    Create a Promotion
                  </Link>
                  <Link
                    href="/hopping-deals-business-directory"
                    className="inline-flex h-11 items-center rounded-xl border border-white/25 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-gold/60 hover:text-gold"
                  >
                    Browse the Directory
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;

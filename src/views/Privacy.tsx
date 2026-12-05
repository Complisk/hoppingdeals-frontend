import Link from "next/link";
import Header from "@/components/homePage/Header";
import Footer from "@/components/homePage/Footer";
import PageHero from "@/components/public/PageHero";
import SupportMessageDialog from "@/components/support/SupportMessageDialog";

// The privacy and cookie statements below are the ones already published in the
// Terms of Service (sections 10 and 11). The account and location notes only
// describe what the site's own forms collect. Replace this page with the full,
// lawyer-reviewed policy when it is available.
const Privacy = () => (
  <>
    <Header />
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <PageHero
          scene="lighthouse"
          narrow
          title="Privacy Policy"
          description="How Hopping Deals handles your information."
          crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        />
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16">
          <div className="hd-panel p-6 sm:p-10">
            <div className="max-w-[72ch] space-y-10 leading-7 text-foreground/85 [&_h2]:mb-3 [&_h2]:font-sans [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground [&_li]:mt-1 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:marker:text-gold">
              <section>
                <h2>Privacy and Data Use</h2>
                <p>
                  Hopping Deals does not sell personal data. Use of the platform
                  constitutes consent to the data handling practices described in
                  this policy.
                </p>
              </section>

              <section>
                <h2>Information You Give Us</h2>
                <ul>
                  <li>Account details you enter when you register, such as your name and email address.</li>
                  <li>Business profile details, such as the business name, contact person, phone number, address, categories, and logo.</li>
                  <li>The city you choose, so we can show deals nearby.</li>
                  <li>If you turn on deal alerts, the city you want emails about. You can turn them off in your profile or from any alert email.</li>
                  <li>Messages you send to our support team.</li>
                </ul>
                <p className="mt-3">
                  Business names, addresses, categories, logos, and promotions are
                  shown publicly in the directory and on deal pages. Payments are
                  processed by our payment provider.
                </p>
              </section>

              <section>
                <h2>Cookies and Similar Technologies</h2>
                <p>
                  Hopping Deals may use cookies and similar technologies to enable
                  basic platform functionality, security, and user preferences,
                  such as remembering location selections or maintaining session
                  integrity. Hopping Deals does not use cookies for behavioral
                  advertising or cross-site tracking unless expressly disclosed.
                </p>
              </section>

              <section>
                <h2>Questions About Your Data</h2>
                <p className="mb-4">
                  Contact our support team and we’ll respond by email. See also the{" "}
                  <Link href="/terms" className="text-gold underline underline-offset-4">
                    Terms of Service
                  </Link>
                  .
                </p>
                <SupportMessageDialog triggerVariant="outline" triggerClassName="rounded-xl" />
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  </>
);

export default Privacy;

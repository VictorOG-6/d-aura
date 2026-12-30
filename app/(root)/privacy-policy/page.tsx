import { PolicyHero, PolicyList } from "@/components/shared/policy-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Learn how D'aura collects, uses, and protects your personal data.",
  path: "/privacy-policy",
});

export default async function PrivacyPolicyPage() {
  const sections = [
    {
      id: "01",
      title: "Data Controller",
      content: (
        <>
          <p>
            D'aura is the data controller for the processing of personal data
            collected through the D'aura platform. We are responsible for
            ensuring that your data is processed in accordance with data
            protection laws.
          </p>
          <p className="mt-3">
            Contact:{" "}
            <a
              href="mailto:d'aura@gmail.com"
              className="text-primary font-medium underline underline-offset-4 transition-opacity hover:opacity-60"
            >
              d'aura@gmail.com
            </a>
          </p>
        </>
      ),
    },
    {
      id: "02",
      title: "Data Collection",
      content: (
        <PolicyList
          items={
            [
              "Name and contact details",
              "Account login information",
              "Payment and transaction data",
              "Service provider and client information",
            ] as string[]
          }
        />
      ),
    },
    {
      id: "03",
      title: "Purpose of Processing",
      content: (
        <PolicyList
          items={
            [
              "To operate and improve the platform",
              "Processing payments and transactions",
              "Communicating with you about your account and services",
              "Complying with legal and regulatory requirements",
            ] as string[]
          }
        />
      ),
    },
    {
      id: "04",
      title: "Legal Basis (GDPR)",
      content: (
        <PolicyList
          items={
            [
              "Consent",
              "Contractual necessity",
              "Legal obligation",
              "Vital interests",
              "Public interest",
            ] as string[]
          }
        />
      ),
    },
    {
      id: "05",
      title: "Data Sharing",
      content: (
        <p>
          Data may be shared with payment providers, hosting providers, and
          authorities when required by law. We do not sell your personal data to
          third parties.
        </p>
      ),
    },
    {
      id: "06",
      title: "Data Retention",
      content: (
        <p>
          Personal data is retained only as long as necessary for providing the
          platform services and complying with legal obligations. After the
          retention period expires, data is securely deleted or anonymised.
        </p>
      ),
    },
    {
      id: "07",
      title: "Your Rights",
      content: (
        <PolicyList
          items={
            [
              "Access to your personal data",
              "Rectification of inaccurate data",
              "Deletion of data ('right to be forgotten')",
              "Restriction of processing",
              "Data Portability",
              "Objection",
              "Automated decision-making",
            ] as string[]
          }
        />
      ),
    },
  ];

  return (
    <main className="bg-background">
      <section className="max-w-7xl mx-auto min-h-screen">
        <PolicyHero
          label="Privacy Policy"
          title="Privacy Policy"
          updated="Last updated: 27/04/2026"
          description="Learn how D'aura collects, uses, and protects your personal data on the D'aura platform."
        />
        <div className="fluid-width max-w-8xl mx-auto px-4 pb-24 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 pt-12 lg:grid-cols-[220px_1fr] lg:gap-16 lg:pt-16">
            {/* Sticky TOC */}
            <aside className="hidden lg:block">
              <div className="border-border bg-card sticky top-24 rounded-2xl border p-6 shadow-sm">
                <p className="text-secondary mb-4 text-[0.65rem] font-bold tracking-[0.16em] uppercase">
                  Contents
                </p>
                <nav className="flex flex-col gap-0.5">
                  {sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#section-${s.id}`}
                      className="text-secondary hover:bg-muted hover:text-primary flex items-center gap-2.5 rounded-lg px-2 py-2 text-[0.82rem] transition-colors"
                    >
                      <span className="text-[#8E8E93] min-w-[1.4rem] text-[0.62rem] font-bold">
                        {s.id}
                      </span>
                      {s.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main content */}
            <article className="flex flex-col">
              {sections.map((s) => (
                <section
                  key={s.id}
                  id={`section-${s.id}`}
                  className="border-border scroll-mt-24 border-b py-10 first:pt-0 last:border-b-0"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="border-border bg-muted text-secondary rounded-md border px-2 py-0.5 text-[0.62rem] font-bold tracking-wide uppercase">
                      {s.id}
                    </span>
                    <h2 className="font-bricolage-grotesque text-primary text-xl font-bold tracking-tight">
                      {s.title}
                    </h2>
                  </div>
                  <div className="text-secondary [&_strong]:text-primary text-[0.97rem] leading-[1.8] [&_strong]:font-semibold">
                    {s.content}
                  </div>
                </section>
              ))}
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

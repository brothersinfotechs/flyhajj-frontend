import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionReveal } from "@/components/site/SectionReveal";
import { CTABanner } from "@/components/site/CTABanner";
import { Check, FileText, IdCard, Wallet, Clock } from "lucide-react";

export const Route = createFileRoute("/hajj/pre-registration")({
  head: () => ({
    meta: [
      { title: "Hajj Pre-Registration — Fly Hajj" },
      { name: "description", content: "Secure your Hajj seat early with Fly Hajj pre-registration. Guided documentation, payment, and tracking support." },
      { property: "og:title", content: "Hajj Pre-Registration — Fly Hajj" },
      { property: "og:description", content: "Reserve your Hajj slot in advance with hassle-free pre-registration from Fly Hajj." },
      { property: "og:url", content: "/hajj/pre-registration" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/hajj/pre-registration" }],
  }),
  component: HajjPreRegistration,
});

const steps = [
  { icon: FileText, title: "1. Submit Application", text: "Fill in the pre-registration form with your personal and travel details." },
  { icon: IdCard, title: "2. Document Verification", text: "Provide NID/passport copy — our team verifies eligibility within 24 hours." },
  { icon: Wallet, title: "3. Registration Fee", text: "Pay the government-mandated pre-registration deposit through secure channels." },
  { icon: Clock, title: "4. Serial & Tracking", text: "Receive your official Hajj serial number and track your slot with us." },
];

const documentGroups: { title: string; items: string[] }[] = [
  {
    title: "Government Fee",
    items: ["BDT 30,000 / person"],
  },
  {
    title: "Adult Application (Bangladeshi Resident)",
    items: ["NID / Passport copy", "Valid mobile number"],
  },
  {
    title: "Non-Resident Bangladeshi (NRB) Applicant",
    items: [
      "Passport copy",
      "Color-scanned soft copy of the birth certificate",
      "Passport-size color photo (soft copy)",
      "Valid mobile number & email ID",
    ],
  },
  {
    title: "Child Applicant (along with parents)",
    items: [
      "Birth certificate / passport copy",
      "Passport-size color photo (soft copy)",
      "Parent's valid mobile number & email ID",
    ],
  },
];

function HajjPreRegistration() {
  return (
    <>
      <PageHeader
        title="Hajj Pre-Registration"
        subtitle="Reserve your Hajj serial early — we handle every step of the process."
        image="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1800&q=80"
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionReveal className="text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-gold">How It Works</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-ink">Simple 4-step process</h2>
          <p className="mt-4 mx-auto max-w-2xl text-ink-soft">
            Pre-registration secures your Hajj serial number with the Ministry of Religious Affairs.
            The earlier you register, the sooner your Hajj turn arrives.
          </p>
        </SectionReveal>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <SectionReveal key={s.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-border bg-card p-6">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold to-gold-soft text-cream">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">{s.text}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      <section className="bg-cream-dark/40 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <SectionReveal>
            <div className="blob-mask aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1565019011521-b0575cbb57c8?w=1200&q=80" alt="Hajj pre-registration" className="h-full w-full object-cover" />
            </div>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <p className="text-sm uppercase tracking-[0.25em] text-gold">Required Documents</p>
            <h2 className="mt-3 font-display text-4xl text-ink">What you'll need</h2>
            <div className="mt-6 grid gap-6">
              {documentGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="font-display text-lg text-ink">{group.title}</h3>
                  <ul className="mt-2 grid gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-ink-soft">
                        <Check className="mt-1 h-5 w-5 flex-shrink-0 text-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6 rounded-2xl border border-gold/40 bg-gold/10 px-5 py-3 text-sm text-ink">
              <span className="font-semibold">Note:</span> Hajj pre-registration is validated for 2 years.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-gold hover:text-ink transition">
                Start Pre-Registration
              </Link>
              <Link to="/packages" className="inline-flex items-center rounded-full border border-ink px-6 py-3 text-sm font-semibold text-ink hover:bg-ink hover:text-white transition">
                View Packages
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

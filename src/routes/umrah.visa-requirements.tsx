import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionReveal } from "@/components/site/SectionReveal";
import { CTABanner } from "@/components/site/CTABanner";
import { Check, FileText, IdCard, Plane, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/umrah/visa-requirements")({
  head: () => ({
    meta: [
      { title: "Umrah Visa Requirements — Fly Hajj" },
      { name: "description", content: "Complete Umrah visa requirements, documents, eligibility, and processing timelines with Fly Hajj." },
      { property: "og:title", content: "Umrah Visa Requirements — Fly Hajj" },
      { property: "og:description", content: "Everything you need to know about Umrah visa documents and process." },
      { property: "og:url", content: "/umrah/visa-requirements" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/umrah/visa-requirements" }],
  }),
  component: UmrahVisaRequirements,
});

const steps = [
  { icon: FileText, title: "1. Submit Documents", text: "Share your passport, photos, and application form with our visa team." },
  { icon: ShieldCheck, title: "2. Verification", text: "We review eligibility and vaccination records within 24-48 hours." },
  { icon: IdCard, title: "3. e-Visa Processing", text: "We submit your application via the official Saudi Nusuk platform." },
  { icon: Plane, title: "4. Visa Issued", text: "Receive your Umrah e-visa in 3-7 working days — ready to travel." },
];

const documents: { title: string; text: string }[] = [
  {
    title: "Original Passport",
    text: "Must be valid for at least 6 months from your date of travel and have at least two blank pages.",
  },
  {
    title: "Photographs",
    text: "Two recent passport-sized (4cm x 6cm) color photos with a white background.",
  },
  {
    title: "Biometric Enrollment",
    text: "Compulsory for 2026. Usually done via the BioSaudi or Nusuk app on your smartphone with a valid mobile number and email ID.",
  },
  {
    title: "Confirmed Return Ticket",
    text: "A round-trip flight booking.",
  },
  {
    title: "Proof of Accommodation",
    text: "Pre-booked hotel confirmation in Makkah and Madinah.",
  },
];

const eligibility = [
  "Muslims of all nationalities are welcome",
  "Women under 45 must travel with a Mahram",
  "Women over 45 may travel in an organised group without Mahram",
  "Children must be accompanied by parents/guardians",
  "Visa valid for 90 days from issuance, single entry, 30-day stay",
];

function UmrahVisaRequirements() {
  return (
    <>
      <PageHeader
        title="Umrah Visa Requirements"
        subtitle="Everything you need to prepare for a smooth Umrah visa approval."
        image="https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=1800&q=80"
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionReveal className="text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-gold">Process</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-ink">4-step visa processing</h2>
          <p className="mt-4 mx-auto max-w-2xl text-ink-soft">
            Fly Hajj handles your Umrah e-visa end-to-end through the official Saudi Nusuk platform.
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
              <img src="https://images.unsplash.com/photo-1519817650390-64a93db51149?w=1200&q=80" alt="Umrah visa documents" className="h-full w-full object-cover" />
            </div>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <p className="text-sm uppercase tracking-[0.25em] text-gold">Essential Documents</p>
            <h2 className="mt-3 font-display text-4xl text-ink">Umrah visa essentials</h2>
            <ul className="mt-6 grid gap-4">
              {documents.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <Check className="mt-1 h-5 w-5 flex-shrink-0 text-gold" />
                  <div>
                    <h3 className="font-display text-lg text-ink">{item.title}</h3>
                    <p className="text-sm text-ink-soft leading-relaxed">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </SectionReveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionReveal className="text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-gold">Eligibility</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-ink">Who can apply</h2>
        </SectionReveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {eligibility.map((item, i) => (
            <SectionReveal key={item} delay={i * 0.05}>
              <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
                <Check className="mt-1 h-5 w-5 flex-shrink-0 text-gold" />
                <span className="text-ink-soft">{item}</span>
              </div>
            </SectionReveal>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-gold hover:text-ink transition">
            Apply for Umrah Visa
          </Link>
          <Link to="/packages" className="inline-flex items-center rounded-full border border-ink px-6 py-3 text-sm font-semibold text-ink hover:bg-ink hover:text-white transition">
            View Packages
          </Link>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
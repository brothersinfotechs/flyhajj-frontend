import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionReveal } from "@/components/site/SectionReveal";
import { CTABanner } from "@/components/site/CTABanner";
import { Heart, Compass } from "lucide-react";
import aboutMakkah from "@/assets/about-makkah.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Fly Hajj — Your Trusted Hajj & Umrah Partner" },
      { name: "description", content: "Fly Hajj is a trusted Hajj & Umrah agency serving Bangladesh, USA & UK with personalised, quality service for every pilgrim." },
      { property: "og:title", content: "About Fly Hajj" },
      { property: "og:description", content: "Trusted Hajj & Umrah agency offering visa, premium stays, guided tours and personalised packages." },
      { property: "og:url", content: "/about" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHeader title="Our Story" subtitle="Built on sincerity, refined over a decade of pilgrim journeys." />

      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-20 md:grid-cols-2 md:items-center">
        <SectionReveal>
          <div className="relative">
            <div className="blob-mask aspect-[4/5]">
              <img src={aboutMakkah.url} alt="Masjid al-Haram with Makkah Royal Clock Tower" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 rounded-full border-2 border-gold md:block" />
          </div>
        </SectionReveal>
        <SectionReveal delay={0.15}>
          <p className="text-sm uppercase tracking-[0.25em] text-gold">About Us</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-ink">More than a travel agency — your partner in faith</h2>
          <p className="mt-6 text-ink-soft leading-relaxed">
            At <strong>Fly Hajj</strong>, we are more than just a travel agency — we are a dedicated partner
            in your spiritual and travel journeys. As a trusted Hajj and Umrah services provider in
            Bangladesh, USA and UK, we offer seamless visa assistance, premium accommodations,
            guided tours, and hassle-free travel arrangements. Whether you're looking for budget-friendly
            options or luxury experiences, our packages cater to every pilgrim's needs.
          </p>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Beyond pilgrimage, we also offer spiritual and cultural tours, providing travelers with
            enriching journeys to destinations that inspire and connect. With a deep commitment to
            excellence, we ensure a smooth and fulfilling experience from start to finish. Let us
            handle the details while you focus on what truly matters — your journey of faith and
            discovery.
          </p>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Fly Hajj is an established Hajj and Umrah agency with a primary focus on one-to-one
            personalised service based on quality, trust and realistic expectations. Whether you
            choose a standard or a tailor-made luxury Hajj or Umrah package, our attention to detail
            remains the same for every customer — ensuring your experience is pleasantly memorable.
            Our packages are carefully designed for budget customers as well as executive class travelers.
          </p>
        </SectionReveal>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-2">
        {[
          { icon: Compass, title: "Our Mission", text: "To make Hajj and Umrah accessible, dignified, and spiritually focused — by handling every logistical detail with excellence." },
          { icon: Heart, title: "Our Vision", text: "A pilgrimage experience where every guest feels cared for like family, regardless of background or budget tier." },
        ].map((c, i) => (
          <SectionReveal key={c.title} delay={i * 0.1}>
            <div className="h-full rounded-3xl border border-border bg-card p-8 backdrop-blur">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold to-gold-soft text-cream">
                <c.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-display text-3xl text-ink">{c.title}</h3>
              <p className="mt-3 text-ink-soft leading-relaxed">{c.text}</p>
            </div>
          </SectionReveal>
        ))}
      </section>

      <CTABanner />
    </>
  );
}
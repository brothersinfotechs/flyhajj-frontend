import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { SectionReveal } from "@/components/site/SectionReveal";
import { TestimonialSlider } from "@/components/site/TestimonialSlider";
import { CTABanner } from "@/components/site/CTABanner";
import { PackageCard } from "@/components/site/PackageCard";
import { packages } from "@/data/packages";
import { services } from "@/data/site";
import { Plane, Hotel, Compass } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import aboutMakkah from "@/assets/about-makkah.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bayt al-Safar — Sacred Hajj & Umrah Journeys" },
      { name: "description", content: "Premium Hajj & Umrah packages with 5-star stays, scholar-led groups, and end-to-end care from New York." },
      { property: "og:title", content: "Bayt al-Safar — Sacred Hajj & Umrah Journeys" },
      { property: "og:description", content: "Premium Hajj & Umrah packages with 5-star stays and scholar-led guidance." },
      { property: "og:image", content: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1200&q=80" },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:image", content: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1200&q=80" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const iconMap = { Plane, Hotel, Compass } as const;

function Index() {
  return (
    <>
      <Hero />

      {/* About */}
      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-2 md:items-center">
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
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-gold">
            Learn more about us <ArrowRight className="h-4 w-4" />
          </Link>
        </SectionReveal>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-gold">What We Offer</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-ink">Care at every step of your pilgrimage</h2>
        </SectionReveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap];
            return (
              <SectionReveal key={s.title} delay={i * 0.1}>
                <div className="group h-full rounded-3xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-xl hover:border-gold/40">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold to-gold-soft text-cream shadow-md transition-transform group-hover:rotate-6">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-ink">{s.title}</h3>
                  <p className="mt-2 text-ink-soft leading-relaxed">{s.desc}</p>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </section>

      {/* Featured packages */}
      <section className="bg-cream-dark/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionReveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-gold">Tour Packages</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl text-ink">Choose the journey that suits you</h2>
            </div>
            <Link to="/packages" className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-gold">
              View all packages <ArrowRight className="h-4 w-4" />
            </Link>
          </SectionReveal>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {packages.map((p, i) => <PackageCard key={p.name} pkg={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionReveal className="text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-gold">Pilgrim Voices</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-ink">Stories from those we've served</h2>
        </SectionReveal>
        <div className="mt-16">
          <TestimonialSlider />
        </div>
      </section>

      <CTABanner />
    </>
  );
}

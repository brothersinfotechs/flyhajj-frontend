import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { TestimonialCard } from "@/components/site/TestimonialCard";
import { CTABanner } from "@/components/site/CTABanner";
import { SectionReveal } from "@/components/site/SectionReveal";
import { TESTIMONIALS } from "@/data/siteData";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — Bayt al-Safar" },
      { name: "description", content: "Read what pilgrims say about their Hajj and Umrah journeys with us." },
      { property: "og:title", content: "Pilgrim Testimonials" },
      { property: "og:description", content: "Stories from those we've served." },
      { property: "og:url", content: "/testimonials" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: Testimonials,
});

function Testimonials() {
  console.log("TESTIMONIALS COUNT:", TESTIMONIALS?.length);
  console.log("TESTIMONIALS DATA:", JSON.stringify(TESTIMONIALS));

  if (!TESTIMONIALS || TESTIMONIALS.length === 0) {
    return (
      <>
        <PageHeader title="Pilgrim Voices" subtitle="Reflections from guests who have journeyed with us." />
        <section className="mx-auto max-w-6xl px-6 pb-24 text-center">
          <p className="rounded-2xl border border-gold/30 bg-card p-8 text-ink">
            No testimonials found. Count: {TESTIMONIALS?.length}
          </p>
        </section>
      </>
    );
  }

  const all = TESTIMONIALS.filter((t) => t.isActive !== false);
  return (
    <>
      <PageHeader title="Pilgrim Voices" subtitle="Reflections from guests who have journeyed with us." />
      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
          {all.map((t, i) => (
            <SectionReveal key={t.id} delay={i * 0.05}>
              <TestimonialCard t={t} />
            </SectionReveal>
          ))}
        </div>
      </section>
      <CTABanner />
    </>
  );
}
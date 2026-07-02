import { SectionReveal } from "./SectionReveal";
import { site } from "@/data/site";

export function PageHeader({ title, subtitle, image }: { title: string; subtitle?: string; image?: string }) {
  const bg = image ?? "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1800&q=80";
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 -z-10">
        <img src={bg} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/70 to-cream" />
      </div>
      <SectionReveal className="mx-auto max-w-4xl px-6 text-center">
        <p className="font-display text-gold/80 text-xl">{site.arabic}</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl text-ink">{title}</h1>
        {subtitle && <p className="mt-5 mx-auto max-w-2xl text-ink-soft leading-relaxed">{subtitle}</p>}
      </SectionReveal>
    </section>
  );
}
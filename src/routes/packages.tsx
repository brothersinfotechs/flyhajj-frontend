import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PackageCard } from "@/components/site/PackageCard";
import { CTABanner } from "@/components/site/CTABanner";
import { useSiteData } from "@/context/SiteContext";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Hajj & Umrah Packages — Bayt al-Safar" },
      { name: "description", content: "Silver, Gold, and Platinum Hajj & Umrah packages with premium stays, flights, and scholar-led guidance." },
      { property: "og:title", content: "Hajj & Umrah Packages" },
      { property: "og:description", content: "Silver, Gold, and Platinum tiers crafted for every pilgrim." },
      { property: "og:url", content: "/packages" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/packages" }],
  }),
  component: Packages,
});

function Packages() {
  const [filter, setFilter] = useState<"All" | "Non-Shifting" | "Shifting">("All");
  const { packages } = useSiteData();
  const filtered = filter === "All" ? packages : packages.filter((p) => p.type === filter);
  const tabs = ["All", "Non-Shifting", "Shifting"] as const;

  return (
    <>
      <section className="bg-cream pt-12 pb-6">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C9A227]">Our Packages</p>
          <h1 className="mt-3 font-display text-4xl text-ink md:text-5xl">Choose Your Sacred Journey</h1>
          <div className="mx-auto mt-3 h-0.5 w-16 bg-[#C9A227]" />
          <p className="mt-4 text-ink-soft">Carefully crafted Hajj packages for every pilgrim</p>
        </div>

        <div className="mx-auto mt-8 flex max-w-md justify-center gap-2 px-6">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                filter === t
                  ? "bg-[#C9A227] text-white shadow-md"
                  : "bg-white text-ink ring-1 ring-black/10 hover:ring-[#C9A227]"
              }`}
            >
              {t === "All" ? "All Packages" : t}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-cream pb-20 pt-10">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <PackageCard key={p.name} pkg={p} index={i} />
            ))}
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
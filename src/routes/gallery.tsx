import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader } from "@/components/site/PageHeader";
import { Lightbox } from "@/components/site/Lightbox";
import { gallery } from "@/data/gallery";

const categories = ["All", "Makkah", "Madinah", "Pilgrims"] as const;

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Bayt al-Safar" },
      { name: "description", content: "Moments from sacred journeys: Makkah, Madinah, and the pilgrims we've served." },
      { property: "og:title", content: "Gallery" },
      { property: "og:description", content: "Moments from sacred journeys." },
      { property: "og:url", content: "/gallery" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Gallery,
});

function Gallery() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [open, setOpen] = useState<string | null>(null);
  const items = useMemo(() => cat === "All" ? gallery : gallery.filter(g => g.category === cat), [cat]);

  return (
    <>
      <PageHeader title="Gallery" subtitle="Glimpses of sacred sites and the journeys we've shared." />

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                cat === c ? "bg-gradient-to-r from-gold to-[oklch(0.55_0.12_65)] text-cream shadow-md" : "border border-ink/15 text-ink hover:border-gold hover:text-gold"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          <AnimatePresence>
            {items.map((g) => (
              <motion.button
                key={g.src}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setOpen(g.src)}
                className="group mb-4 block w-full overflow-hidden rounded-2xl"
              >
                <img src={g.src} alt={g.alt} className="w-full transition-transform duration-700 group-hover:scale-105" />
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <Lightbox src={open} onClose={() => setOpen(null)} />
    </>
  );
}
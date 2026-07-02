import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/siteData";

export function TestimonialSlider() {
  const featured = useMemo(
    () => TESTIMONIALS.filter((t) => t.isFeatured && t.isActive !== false),
    [],
  );
  const [i, setI] = useState(0);
  const count = featured.length;
  const go = (d: number) => setI((p) => (count ? (p + d + count) % count : 0));

  useEffect(() => {
    if (count <= 1) return;
    const t = setInterval(() => setI((p) => (p + 1) % count), 6000);
    return () => clearInterval(t);
  }, [count]);

  useEffect(() => {
    if (i >= count && count > 0) setI(0);
  }, [count, i]);

  if (count === 0) return null;
  const t = featured[Math.min(i, count - 1)];

  return (
    <div className="relative mx-auto max-w-3xl text-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={t.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex justify-center gap-1">
            {Array.from({ length: t.rating }).map((_, j) => (
              <Star key={j} className="h-5 w-5 fill-gold text-gold" />
            ))}
          </div>
          <p className="mt-6 font-display text-2xl md:text-3xl leading-relaxed text-ink">
            “{t.review}”
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            {t.photo ? (
              <img
                src={t.photo}
                alt={t.name}
                className="h-16 w-16 rounded-full border-[3px] border-gold object-cover"
              />
            ) : (
              <div className="grid h-16 w-16 place-items-center rounded-full border-[3px] border-gold bg-gradient-to-br from-gold to-[#A07D1C] text-xl font-bold text-white">
                {t.name?.charAt(0)?.toUpperCase() || "?"}
              </div>
            )}
            <div>
              <p className="text-sm font-semibold text-ink">{t.name}</p>
              <p className="text-xs text-ink-soft">
                {t.designation}
                {t.company ? ` — ${t.company}` : ""}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-10 flex items-center justify-center gap-4">
        <button onClick={() => go(-1)} aria-label="Previous"
          className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink hover:border-gold hover:text-gold transition">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {featured.map((_, j) => (
            <button key={j} aria-label={`Go to ${j + 1}`} onClick={() => setI(j)}
              className={`h-1.5 rounded-full transition-all ${j === i ? "w-8 bg-gold" : "w-2 bg-ink/20"}`} />
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Next"
          className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink hover:border-gold hover:text-gold transition">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
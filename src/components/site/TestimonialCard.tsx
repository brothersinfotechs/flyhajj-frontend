import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import type { Testimonial } from "@/context/SiteContext";

export function TestimonialCard({ t }: { t: Testimonial }) {
  const [imgError, setImgError] = useState(false);
  useEffect(() => {
    setImgError(false);
  }, [t.photo]);
  const hasPhoto = !!t.photo && !imgError;
  return (
    <div className="break-inside-avoid mb-6 rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
      <Quote className="h-7 w-7 text-gold/60" />
      <p className="mt-3 text-ink/85 leading-relaxed">"{t.review}"</p>
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {hasPhoto ? (
            <img
              src={t.photo}
              alt={t.name}
              onError={() => setImgError(true)}
              className="h-14 w-14 flex-shrink-0 rounded-full border-[3px] border-gold object-cover"
            />
          ) : (
            <div className="grid h-14 w-14 flex-shrink-0 place-items-center rounded-full border-[3px] border-gold bg-gradient-to-br from-gold to-[#A07D1C] text-lg font-bold text-white">
              {t.name?.charAt(0)?.toUpperCase() || "?"}
            </div>
          )}
          <div>
            <p className="font-display text-lg text-ink leading-tight">{t.name}</p>
            <p className="text-xs text-ink-soft">
              {t.designation}
              {t.company ? ` — ${t.company}` : ""}
            </p>
          </div>
        </div>
        <div className="flex gap-0.5">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-gold text-gold" />
          ))}
        </div>
      </div>
    </div>
  );
}
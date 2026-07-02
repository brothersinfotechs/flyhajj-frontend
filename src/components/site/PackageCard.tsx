import { Check, Star, Clock, MapPin, AlertCircle, ChevronDown } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Package } from "@/data/packages";
import { PACKAGE_GALLERY_PLACEHOLDER } from "@/data/packages";
import { useSiteData } from "@/context/SiteContext";
import { motion } from "framer-motion";
import { useState } from "react";
import ImageLightbox from "@/components/site/ImageLightbox";

function Stars({ count }: { count: number }) {
  return (
    <span className="inline-flex">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-3 w-3 fill-[#C9A227] text-[#C9A227]" />
      ))}
    </span>
  );
}

export function PackageCard({ pkg: pkgProp, index }: { pkg: Package; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const { packages } = useSiteData();
  // Prefer the live copy in context (so admin gallery edits show instantly);
  // fall back to the prop for safety.
  const pkg = packages.find((p) => p.id === pkgProp.id) ?? pkgProp;
  const visible = expanded ? pkg.features : pkg.features.slice(0, 6);
  const hasMore = pkg.features.length > 6;
  const base = pkg.gallery ?? { img1: "", img2: "", img3: "" };
  const gallery = {
    img1: base.img1 || PACKAGE_GALLERY_PLACEHOLDER,
    img2: base.img2 || PACKAGE_GALLERY_PLACEHOLDER,
    img3: base.img3 || PACKAGE_GALLERY_PLACEHOLDER,
  };
  const images = [gallery.img1, gallery.img2, gallery.img3];
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className={`group relative flex w-[88vw] max-w-sm shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-white shadow-xl transition-shadow hover:shadow-2xl md:w-auto md:max-w-none md:shrink ${
        pkg.featured ? "ring-2 ring-[#C9A227]" : "ring-1 ring-black/5"
      }`}
    >
      {/* 0. Gallery */}
      <div
        className="grid h-[160px] gap-[2px] overflow-hidden bg-black/5 md:h-[200px]"
        style={{ gridTemplateColumns: "2fr 1fr", gridTemplateRows: "1fr 1fr", borderRadius: "12px 12px 0 0" }}
      >
        <button
          type="button"
          onClick={() => setLightbox(0)}
          className="row-span-2 block overflow-hidden"
          aria-label={`${pkg.name} gallery image 1`}
        >
          <img src={gallery.img1} alt={`${pkg.name} — 1`} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
        </button>
        <button type="button" onClick={() => setLightbox(1)} className="block overflow-hidden" aria-label={`${pkg.name} gallery image 2`}>
          <img src={gallery.img2} alt={`${pkg.name} — 2`} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
        </button>
        <button type="button" onClick={() => setLightbox(2)} className="block overflow-hidden" aria-label={`${pkg.name} gallery image 3`}>
          <img src={gallery.img3} alt={`${pkg.name} — 3`} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
        </button>
      </div>

      {/* 1. Top banner */}
      <div className="relative bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] p-6 pt-5">
        <div className="flex items-start justify-between gap-2">
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/90 ring-1 ring-white/15">
            {pkg.type}
          </span>
          {pkg.badge && (
            <span className="rounded-full bg-[#C9A227] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A]">
              {pkg.badge}
            </span>
          )}
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-white">
          {pkg.name}
        </h3>
        <div className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#C9A227]">
          <Clock className="h-3.5 w-3.5" />
          <span>{pkg.duration}</span>
        </div>
      </div>

      {/* 2. Hotel info strip */}
      <div className="grid grid-cols-2 gap-px bg-white/5 bg-[#111111] text-white">
        {[
          { city: "Makkah", hotel: pkg.hotelMakkah },
          { city: "Madinah", hotel: pkg.hotelMadinah },
        ].map((h) => (
          <div key={h.city} className="bg-[#111111] p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C9A227]">
              <MapPin className="h-3.5 w-3.5" /> {h.city}
            </div>
            <div className="mt-1.5">
              <Stars count={h.hotel.stars} />
            </div>
            <p className="mt-1 text-xs leading-snug text-white/80">{h.hotel.name}</p>
          </div>
        ))}
      </div>

      {/* 3. Price */}
      <div className="grid grid-cols-2 gap-px bg-black/5">
        {[
          { label: "Quad Sharing", price: pkg.quadPrice },
          { label: "Double Sharing", price: pkg.doublePrice },
        ].map((p) => (
          <div key={p.label} className="bg-white p-4 text-center">
            <div className="text-[11px] font-medium uppercase tracking-wider text-ink-soft">
              {p.label}
            </div>
            <div className="mt-1 font-display text-xl font-bold text-[#C9A227] md:text-2xl">
              {p.price}
            </div>
            <div className="text-[10px] text-ink-soft">per person</div>
          </div>
        ))}
      </div>

      {/* 4. Features */}
      <div className="flex-1 bg-white px-6 py-5">
        <ul className="space-y-2.5">
          {visible.map((f) => (
            <li key={f} className="flex gap-2.5 text-sm text-ink/85">
              <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#C9A227]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#C9A227] hover:underline"
          >
            {expanded ? "Show Less" : `Show ${pkg.features.length - 6} More`}
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>

      {/* 5. Note */}
      {pkg.note && (
        <div className="mx-6 mb-4 flex gap-2 rounded-lg bg-[#FFF8E7] p-3 text-xs text-[#8a6c10]">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <span>{pkg.note}</span>
        </div>
      )}

      {/* 6. CTA */}
      <div className="px-6 pb-6">
        <Link
          to="/contact"
          className="block w-full rounded-lg bg-[#C9A227] py-3 text-center text-sm font-bold text-[#1A1A1A] transition-colors hover:bg-[#a8851d]"
        >
          Book Now
        </Link>
      </div>

      {lightbox !== null && (
        <ImageLightbox
          images={images}
          startIndex={lightbox}
          onClose={() => setLightbox(null)}
          alt={pkg.name}
        />
      )}
    </motion.article>
  );
}
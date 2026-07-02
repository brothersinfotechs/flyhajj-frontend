import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import kaabaHero from "@/assets/kaaba-hero.png.asset.json";

const slides = [
  {
    image: kaabaHero.url,
    tawaf: true,
    heading: ["Sacred Journeys to", "Makkah & Madinah"],
    sub: "Witness the beauty of Tawaf — join thousands of pilgrims circling the Holy Kaaba.",
  },
  {
    image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=1600",
    tawaf: false,
    heading: ["Perform Hajj & Umrah", "With Peace of Mind"],
    sub: "Trusted by thousands of pilgrims — we handle everything so you can focus on worship.",
  },
];

export function Hero() {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + slides.length) % slides.length);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[i];

  return (
    <section className="relative isolate mt-20 h-[calc(100vh-5rem)] w-full overflow-hidden bg-black">
      {/* Background image slider */}
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt=""
            className="h-full w-full object-cover animate-ken-burns"
          />
          {slide.tawaf && (
            <>
              <span className="tawaf-ring" aria-hidden="true" />
              <span className="tawaf-ring-inner" aria-hidden="true" />
              <span className="kaaba-glow" aria-hidden="true" />
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p
              dir="rtl"
              lang="ar"
              style={{ fontFamily: "var(--font-arabic)" }}
              className="text-xl text-[#C9922A] md:text-2xl"
            >
              لَبَّيْكَ اللَّهُمَّ لَبَّيْك
            </p>

            <h1
              style={{ fontFamily: "var(--font-serif)" }}
              className="mt-5 text-5xl font-bold leading-[1.05] text-white md:text-6xl lg:text-7xl"
            >
              {slide.heading[0]}
              <br />
              {slide.heading[1]}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-white/90 md:text-lg">
              {slide.sub}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 rounded-full bg-[#C9922A] px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 hover:brightness-110"
              >
                Explore Packages <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full border border-white bg-transparent px-8 py-4 text-sm font-semibold text-white transition-all hover:scale-105 hover:bg-white/10"
              >
                Talk to an Advisor
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Arrows */}
      <button
        aria-label="Previous slide"
        onClick={() => go(i - 1)}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white opacity-70 backdrop-blur-sm transition hover:opacity-100 md:left-8"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        aria-label="Next slide"
        onClick={() => go(i + 1)}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white opacity-70 backdrop-blur-sm transition hover:opacity-100 md:right-8"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => setI(idx)}
            className={`h-2.5 rounded-full transition-all ${
              idx === i ? "w-8 bg-[#C9922A]" : "w-2.5 bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CTABanner() {
  return (
    <section className="relative isolate mx-6 my-24 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[oklch(0.55_0.12_65)] via-gold to-gold-soft px-8 py-20 text-center text-cream md:mx-auto md:max-w-6xl">
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 w-full opacity-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0 60 Q300 0 600 60 T1200 60 V120 H0 Z" fill="currentColor">
          <animate attributeName="d"
            values="M0 60 Q300 0 600 60 T1200 60 V120 H0 Z;
                    M0 60 Q300 120 600 60 T1200 60 V120 H0 Z;
                    M0 60 Q300 0 600 60 T1200 60 V120 H0 Z"
            dur="8s" repeatCount="indefinite" />
        </path>
      </svg>
      <p className="font-display text-2xl text-cream/80">لَبَّيْكَ اللَّهُمَّ لَبَّيْك</p>
      <h2 className="mt-3 font-display text-4xl md:text-5xl">Begin Your Sacred Journey</h2>
      <p className="mt-4 mx-auto max-w-xl text-cream/85">Speak with a pilgrimage advisor today and we'll craft a journey tailored to your family.</p>
      <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-4 text-ink font-semibold shadow-xl hover:-translate-y-0.5 transition-transform">
        Start Planning <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
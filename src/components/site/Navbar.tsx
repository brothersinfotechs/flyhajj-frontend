import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE_INFO } from "@/data/siteInfo.js";
import logo from "@/assets/fly-hajj-logo.png.asset.json";

type NavLink = { to: string; label: string; children?: { to: string; label: string }[] };

const links: NavLink[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  {
    to: "/hajj/pre-registration",
    label: "Hajj",
    children: [{ to: "/hajj/pre-registration", label: "Hajj Pre-Registration" }],
  },
  {
    to: "/umrah/visa-requirements",
    label: "Umrah",
    children: [{ to: "/umrah/visa-requirements", label: "Umrah Visa Requirements" }],
  },
  { to: "/packages", label: "Packages" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/gallery", label: "Gallery" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-[0_2px_24px_-12px_rgba(0,0,0,0.4)]" : ""
      }`}
      style={{ backgroundColor: "#C5BFA6", borderBottom: "1px solid #B0A990" }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link
          to="/"
          aria-label={SITE_INFO.company}
          className="group flex items-center"
        >
          <img
            src={logo.url}
            alt={`${SITE_INFO.company} logo`}
            className="h-10 md:h-[52px] w-auto transition-transform group-hover:scale-105"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const active = l.children
              ? l.children.some((c) => pathname === c.to) || pathname.startsWith(l.to + "/")
              : pathname === l.to;
            if (l.children) {
              return (
                <div key={l.to} className="group relative">
                  <Link
                    to={l.to}
                    className={`relative inline-flex items-center gap-1 text-sm font-medium tracking-wide transition-colors ${
                      active ? "text-gold" : "text-ink hover:text-gold"
                    }`}
                  >
                    {l.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1.5 left-0 right-4 h-0.5 bg-gold"
                      />
                    )}
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <div className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-lg">
                      {l.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          className="block px-4 py-3 text-sm text-ink hover:bg-gold/10 hover:text-gold"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative text-sm font-medium tracking-wide transition-colors ${
                  active ? "text-gold" : "text-ink hover:text-gold"
                }`}
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-gold"
                  />
                )}
              </Link>
            );
          })}
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-gold hover:text-ink hover:-translate-y-0.5"
          >
            Contact Us
          </Link>
        </nav>

        <button
          aria-label="Toggle menu"
          className="md:hidden rounded-full p-2 text-ink hover:bg-black/10"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t"
            style={{ backgroundColor: "#C5BFA6", borderTopColor: "#B0A990" }}
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
              {links.map((l) => (
                <div key={l.to}>
                  <Link
                    to={l.to}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-black/10 hover:text-gold"
                  >
                    {l.label}
                  </Link>
                  {l.children && (
                    <div className="ml-4 flex flex-col gap-1 border-l border-black/10 pl-3">
                      {l.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          className="rounded-lg px-3 py-2 text-sm text-ink/80 hover:bg-black/10 hover:text-gold"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/contact"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white"
              >
                Contact Us
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
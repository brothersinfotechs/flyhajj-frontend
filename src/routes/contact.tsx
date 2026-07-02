import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionReveal } from "@/components/site/SectionReveal";
import { Mail, Phone, MapPin, Send, CheckCircle2, Facebook, Instagram, Youtube, MessageCircle, Clock } from "lucide-react";
import { useSiteData } from "@/context/SiteContext";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Bayt al-Safar" },
      { name: "description", content: "Speak with a pilgrimage advisor about your Hajj or Umrah journey." },
      { property: "og:title", content: "Contact Bayt al-Safar" },
      { property: "og:description", content: "Speak with a pilgrimage advisor." },
      { property: "og:url", content: "/contact" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const { siteData: contactData } = useSiteData();

  const whatsappHref = `https://wa.me/${contactData.whatsapp.replace(/\D/g, "")}`;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => setStatus("done"), 1100);
  };

  return (
    <>
      <PageHeader title="Get In Touch" subtitle="We typically reply within a few hours during business days." />

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-12 md:grid-cols-5">
        <SectionReveal className="md:col-span-2">
          <div className="rounded-3xl bg-ink p-8 text-cream/85">
            <h3 className="font-display text-3xl text-cream">Speak with an advisor</h3>
            <p className="mt-2 text-cream/70 text-sm">Our team is here for any question, big or small.</p>
            <ul className="mt-8 space-y-5 text-sm">
              <li className="flex gap-4"><span className="grid h-10 w-10 place-items-center rounded-full bg-gold/20 text-gold"><Phone className="h-4 w-4" /></span><span><div className="text-cream/60 text-xs uppercase tracking-wider">Phone</div>{contactData.phone1}{contactData.phone2 ? <><br />{contactData.phone2}</> : null}</span></li>
              <li className="flex gap-4"><span className="grid h-10 w-10 place-items-center rounded-full bg-gold/20 text-gold"><MessageCircle className="h-4 w-4" /></span><span><div className="text-cream/60 text-xs uppercase tracking-wider">WhatsApp</div><a href={whatsappHref} target="_blank" rel="noreferrer" className="hover:text-gold">{contactData.whatsapp}</a></span></li>
              <li className="flex gap-4"><span className="grid h-10 w-10 place-items-center rounded-full bg-gold/20 text-gold"><Mail className="h-4 w-4" /></span><span><div className="text-cream/60 text-xs uppercase tracking-wider">Email</div>{contactData.email}</span></li>
              <li className="flex gap-4"><span className="grid h-10 w-10 place-items-center rounded-full bg-gold/20 text-gold"><MapPin className="h-4 w-4" /></span><span><div className="text-cream/60 text-xs uppercase tracking-wider">Office</div>{contactData.address}</span></li>
              <li className="flex gap-4"><span className="grid h-10 w-10 place-items-center rounded-full bg-gold/20 text-gold"><Clock className="h-4 w-4" /></span><span><div className="text-cream/60 text-xs uppercase tracking-wider">Office Hours</div>{contactData.officeHours}</span></li>
            </ul>
            <div className="mt-10 flex gap-3">
              {[[Facebook, contactData.facebook], [Instagram, contactData.instagram], [Youtube, contactData.youtube], [MessageCircle, whatsappHref]].map(([Icon, href], i) => {
                const I = Icon as typeof Facebook;
                return (
                  <a key={i} href={(href as string) || "#"} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 hover:border-gold hover:text-gold transition-colors"><I className="h-4 w-4" /></a>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1} className="md:col-span-3">
          <form onSubmit={onSubmit} className="rounded-3xl border border-border bg-card p-8 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" name="name" placeholder="Your name" />
              <Field label="Email" name="email" type="email" placeholder="you@example.com" />
              <Field label="Phone" name="phone" placeholder="+1" />
              <Field label="Interested In" name="package" placeholder="Gold Umrah Package" />
            </div>
            <div className="mt-4">
              <label className="text-xs uppercase tracking-wider text-ink-soft">Message</label>
              <textarea rows={5} required placeholder="Tell us about your group and travel dates…"
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20" />
            </div>
            <button
              type="submit" disabled={status !== "idle"}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-[oklch(0.55_0.12_65)] px-8 py-3.5 text-sm font-semibold text-cream shadow-md transition-all hover:-translate-y-0.5 disabled:opacity-70"
            >
              {status === "idle" && (<>Send Message <Send className="h-4 w-4" /></>)}
              {status === "loading" && "Sending…"}
              {status === "done" && (<>Message Sent <CheckCircle2 className="h-4 w-4" /></>)}
            </button>
            {status === "done" && (
              <p className="mt-4 text-sm text-ink-soft">Thank you — an advisor will be in touch shortly, in shā Allāh.</p>
            )}
          </form>
        </SectionReveal>
      </section>

      <div className="pb-10" />
    </>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-wider text-ink-soft">{label}</label>
      <input
        id={name} name={name} type={type} placeholder={placeholder} required
        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
      />
    </div>
  );
}
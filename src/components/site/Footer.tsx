import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { useSiteData } from "@/context/SiteContext";
import logo from "@/assets/fly-hajj-logo.png.asset.json";

export function Footer() {
  const { siteData: info } = useSiteData();

  const whatsappHref = `https://wa.me/${info.whatsapp.replace(/\D/g, "")}`;
  const socials = [
    { Icon: Facebook, href: info.facebook, label: "Facebook" },
    { Icon: Instagram, href: info.instagram, label: "Instagram" },
    { Icon: Youtube, href: info.youtube, label: "YouTube" },
    { Icon: MessageCircle, href: whatsappHref, label: "WhatsApp" },
  ];

  return (
    <footer className="mt-24 bg-ink text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div>
          <img
            src={logo.url}
            alt={`${info.companyName} logo`}
            className="h-14 w-auto brightness-0 invert"
          />
          <h3 className="mt-5 font-display text-2xl text-cream">{info.companyName}</h3>
          <p className="mt-4 text-sm leading-relaxed text-cream/60">
            {info.tagline}
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[["/","Home"],["/about","About"],["/packages","Packages"],["/testimonials","Testimonials"],["/gallery","Gallery"],["/contact","Contact"]].map(([to,label]) => (
              <li key={to}><Link to={to} className="hover:text-gold transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream">Reach Us</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-gold" /><span>{info.phone1}</span></li>
            {info.phone2 && (
              <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-gold" /><span>{info.phone2}</span></li>
            )}
            <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-gold" /><span>{info.email}</span></li>
            <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-gold" /><span>{info.address}</span></li>
            <li className="flex gap-3"><MessageCircle className="h-4 w-4 mt-0.5 text-gold" /><a href={whatsappHref} target="_blank" rel="noreferrer" className="hover:text-gold">{info.whatsapp}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream">Follow</h4>
          <div className="mt-4 flex gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a key={label} href={href || "#"} aria-label={label} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 hover:border-gold hover:text-gold transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/50">
        {info.copyright}
      </div>
    </footer>
  );
}
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { CONTACT_STORAGE_KEY, SITE_INFO } from "@/data/siteInfo.js";

export type HeroSlide = {
  id: string;
  image: string;
  arabic: string;
  heading1: string;
  heading2: string;
  description: string;
  button1: string;
  button2: string;
};

export type AboutData = {
  heading: string;
  subheading: string;
  description: string;
  story: string;
  mission: string;
  vision: string;
  image: string;
  founded: string;
  stats: { id: string; label: string; value: string; suffix: string; icon: string }[];
  team: {
    id: string;
    name: string;
    designation: string;
    bio: string;
    photo: string;
    facebook: string;
    linkedin: string;
  }[];
};

export type AdminPackage = {
  id: string;
  name: string;
  description: string;
  price: string;
  priceLabel: string;
  duration: string;
  featured: boolean;
  badge: string;
  ctaText: string;
  ctaLink: string;
  sortOrder: number;
  active: boolean;
  features: { id: string; text: string; included: boolean }[];
  image?: string;
};

export type AdminTestimonial = {
  id: string;
  name: string;
  designation: string;
  company: string;
  review: string;
  rating: number;
  photo: string;
  featured: boolean;
  sortOrder: number;
  active: boolean;
};

export type GalleryCategory = { id: string; name: string; slug: string };
export type GalleryImage = {
  id: string;
  title: string;
  image: string;
  alt: string;
  categoryId: string;
  sortOrder: number;
  active: boolean;
};

export type ContactInfo = {
  phone1: string;
  email: string;
  address: string;
  whatsapp: string;
  facebook: string;
  youtube: string;
  instagram: string;
  mapEmbed: string;
  officeHours: string;
};

export type Submission = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
};

export type SiteSettings = {
  siteName: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  logo: string;
  favicon: string;
  facebook: string;
  youtube: string;
  instagram: string;
};

type AdminData = {
  hero: HeroSlide[];
  about: AboutData;
  packages: AdminPackage[];
  testimonials: AdminTestimonial[];
  galleryCategories: GalleryCategory[];
  galleryImages: GalleryImage[];
  contact: ContactInfo;
  submissions: Submission[];
  settings: SiteSettings;
};

const uid = () => Math.random().toString(36).slice(2, 10);

const initialData: AdminData = {
  hero: [
    {
      id: uid(),
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1600&q=80",
      arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْك",
      heading1: "Sacred Journeys to",
      heading2: "Makkah & Madinah",
      description: "Premium Hajj & Umrah experiences with end-to-end care.",
      button1: "View Packages",
      button2: "Contact Us",
    },
    {
      id: uid(),
      image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=1600&q=80",
      arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّد",
      heading1: "Walk in the path of",
      heading2: "the Beloved ﷺ",
      description: "Scholar-led ziyarat and 5-star accommodations.",
      button1: "Our Packages",
      button2: "Get in Touch",
    },
  ],
  about: {
    heading: "About Fly Hajj",
    subheading: "Your trusted Hajj & Umrah partner",
    description: "Fly Hajj is a dedicated partner in spiritual and travel journeys, serving pilgrims from Bangladesh, USA, and UK.",
    story: "Founded with a mission to make sacred journeys accessible, comfortable, and meaningful.",
    mission: "To provide premium pilgrimage experiences with care and devotion.",
    vision: "To be the most trusted Hajj & Umrah operator globally.",
    image: "https://images.unsplash.com/photo-1564769625392-651b2c4f1bf4?w=1200&q=80",
    founded: "2014",
    stats: [
      { id: uid(), label: "Pilgrims Served", value: "500", suffix: "+", icon: "Users" },
      { id: uid(), label: "Journeys Completed", value: "1000", suffix: "+", icon: "Plane" },
      { id: uid(), label: "Years of Service", value: "10", suffix: "+", icon: "Award" },
      { id: uid(), label: "Team Members", value: "50", suffix: "+", icon: "Heart" },
    ],
    team: [
      { id: uid(), name: "Imam Yusuf Karim", designation: "Spiritual Director", bio: "Leads scholarly guidance.", photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80", facebook: "#", linkedin: "#" },
      { id: uid(), name: "Aisha Rahman", designation: "Operations Lead", bio: "Manages logistics end-to-end.", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80", facebook: "#", linkedin: "#" },
    ],
  },
  packages: [
    {
      id: uid(),
      name: "Silver",
      description: "A complete journey with everything you need.",
      price: "$7,495",
      priceLabel: "per person",
      duration: "14 Days",
      featured: false,
      badge: "",
      ctaText: "Book Now",
      ctaLink: "/contact",
      sortOrder: 1,
      active: true,
      features: [
        { id: uid(), text: "4-star hotel in Makkah", included: true },
        { id: uid(), text: "Round-trip economy flights", included: true },
        { id: uid(), text: "Visa processing included", included: true },
      ],
    },
    {
      id: uid(),
      name: "Gold",
      description: "Elevated comfort, closer to the Haram.",
      price: "$9,250",
      priceLabel: "per person",
      duration: "16 Days",
      featured: true,
      badge: "Most Popular",
      ctaText: "Book Now",
      ctaLink: "/contact",
      sortOrder: 2,
      active: true,
      features: [
        { id: uid(), text: "5-star hotel in Makkah", included: true },
        { id: uid(), text: "Premium economy flights", included: true },
        { id: uid(), text: "Resident scholar", included: true },
      ],
    },
  ],
  testimonials: [
    { id: uid(), name: "Omar Siddiqui", designation: "Pilgrim", company: "Houston, TX", review: "An unforgettable spiritual experience.", rating: 5, photo: "https://i.pravatar.cc/150?u=omar", featured: true, sortOrder: 1, active: true },
    { id: uid(), name: "Layla Hassan", designation: "Pilgrim", company: "Chicago, IL", review: "Everything was seamless from start to finish.", rating: 5, photo: "https://i.pravatar.cc/150?u=layla", featured: false, sortOrder: 2, active: true },
  ],
  galleryCategories: [
    { id: "makkah", name: "Makkah", slug: "makkah" },
    { id: "madinah", name: "Madinah", slug: "madinah" },
    { id: "pilgrims", name: "Pilgrims", slug: "pilgrims" },
  ],
  galleryImages: [
    { id: uid(), title: "Kaaba at Night", image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=800&q=80", alt: "Kaaba", categoryId: "makkah", sortOrder: 1, active: true },
    { id: uid(), title: "Prophet's Mosque", image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=800&q=80", alt: "Madinah", categoryId: "madinah", sortOrder: 2, active: true },
    { id: uid(), title: "Pilgrims in Ihram", image: "https://images.unsplash.com/photo-1564769625392-651b2c4f1bf4?w=800&q=80", alt: "Pilgrims", categoryId: "pilgrims", sortOrder: 3, active: true },
  ],
  contact: {
    phone1: SITE_INFO.phone1,
    email: SITE_INFO.email,
    address: SITE_INFO.address,
    whatsapp: SITE_INFO.whatsapp,
    facebook: SITE_INFO.facebook,
    youtube: SITE_INFO.youtube,
    instagram: SITE_INFO.instagram,
    mapEmbed: SITE_INFO.mapEmbed,
    officeHours: SITE_INFO.officeHours,
  },
  submissions: [
    { id: uid(), name: "Ahmed Khan", email: "ahmed@example.com", phone: "+1 555 0101", subject: "Hajj 2026 inquiry", message: "I would like more info about the Gold package for two pilgrims.", date: "2026-06-20", read: false },
    { id: uid(), name: "Sara Ali", email: "sara@example.com", phone: "+44 20 7946 0958", subject: "Umrah booking", message: "Planning Umrah for a family of 4 in Ramadan.", date: "2026-06-18", read: false },
    { id: uid(), name: "Mohammed Rahman", email: "m.rahman@example.com", phone: "+880 171 234 5678", subject: "Group discount", message: "Group of 12 from Dhaka — what's available?", date: "2026-06-15", read: true },
  ],
  settings: {
    siteName: "Fly Hajj",
    tagline: SITE_INFO.tagline,
    metaTitle: "Fly Hajj — Premium Hajj & Umrah",
    metaDescription: "Premium Hajj & Umrah packages with 5-star stays and scholar-led groups.",
    logo: "/__l5e/assets-v1/25bd42ff-3c99-4357-8dd8-36c8f21f8c05/fly-hajj-logo.png",
    favicon: "/__l5e/assets-v1/25bd42ff-3c99-4357-8dd8-36c8f21f8c05/fly-hajj-logo.png",
    facebook: SITE_INFO.facebook,
    youtube: SITE_INFO.youtube,
    instagram: SITE_INFO.instagram,
  },
};

type AdminContextType = {
  ready: boolean;
  authed: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  data: AdminData;
  setData: React.Dispatch<React.SetStateAction<AdminData>>;
  updateContact: (contact: ContactInfo) => void;
};

const AdminContext = createContext<AdminContextType | null>(null);
const AUTH_STORAGE_KEY = "flyhajj_admin_auth";
const DATA_STORAGE_KEY = "flyhajj_admin_data";

type LegacyContactInfo = Partial<ContactInfo> & {
  phone?: string;
  mapsEmbed?: string;
  hours?: string;
};

const mergeAdminData = (saved: Partial<AdminData>): AdminData => {
  const savedContact = saved.contact as LegacyContactInfo | undefined;

  return {
    ...initialData,
    ...saved,
    about: { ...initialData.about, ...saved.about },
    contact: {
      ...initialData.contact,
      ...savedContact,
      phone1: savedContact?.phone1 || savedContact?.phone || initialData.contact.phone1,
      mapEmbed: savedContact?.mapEmbed || savedContact?.mapsEmbed || initialData.contact.mapEmbed,
      officeHours: savedContact?.officeHours || savedContact?.hours || initialData.contact.officeHours,
    },
    settings: { ...initialData.settings, ...saved.settings },
  };
};

const persistAdminData = (nextData: AdminData) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(nextData));
  } catch {
    /* ignore */
  }
};

const persistContactInfo = (contact: ContactInfo) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(contact));
    window.dispatchEvent(new Event("flyHajj_contactInfoUpdated"));
  } catch {
    /* ignore */
  }
};

export function AdminProvider({ children }: { children: ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [data, setData] = useState<AdminData>(initialData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setAuthed(window.localStorage.getItem(AUTH_STORAGE_KEY) === "1");
    try {
      const raw = window.localStorage.getItem(DATA_STORAGE_KEY);
      const contactRaw = window.localStorage.getItem(CONTACT_STORAGE_KEY);
      if (raw) {
        const savedData = mergeAdminData(JSON.parse(raw));
        setData(contactRaw ? { ...savedData, contact: { ...savedData.contact, ...JSON.parse(contactRaw) } } : savedData);
      } else if (contactRaw) {
        setData({ ...initialData, contact: { ...initialData.contact, ...JSON.parse(contactRaw) } });
      }
    } catch {
      /* ignore */
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !loaded) return;
    try {
      window.localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  }, [data, loaded]);

  const login = (email: string, password: string) => {
    const users = [
      { email: "admin@flyhajj.com", password: "admin123" },
      { email: "brothersinfotech007@gmail.com", password: "Monerkotha@#@789" },
    ];
    if (users.some((u) => u.email === email.trim().toLowerCase() && u.password === password)) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, "1");
      setAuthed(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    setAuthed(false);
  };

  const updateContact = (contact: ContactInfo) => {
    setData((current) => {
      const nextData = { ...current, contact };
      persistAdminData(nextData);
      persistContactInfo(contact);
      return nextData;
    });
  };

  return (
    <AdminContext.Provider value={{ ready: loaded, authed, login, logout, data, setData, updateContact }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}

export { uid };
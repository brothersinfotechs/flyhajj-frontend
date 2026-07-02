import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { PACKAGES, SITE_INFO, TESTIMONIALS, type Package } from "@/data/siteData";

export type SiteData = {
  phone1: string;
  phone2: string;
  whatsapp: string;
  email: string;
  address: string;
  facebook: string;
  youtube: string;
  instagram: string;
  officeHours: string;
  mapEmbed: string;
  companyName: string;
  tagline: string;
  copyright: string;
};

export type PackageGallerySlot = "img1" | "img2" | "img3";
export type PackageGallery = Record<PackageGallerySlot, string>;

export type Testimonial = {
  id: number;
  name: string;
  designation: string;
  company: string;
  review: string;
  rating: number;
  photo: string;
  isFeatured: boolean;
  isActive: boolean;
  sortOrder: number;
};

export type TestimonialInput = Omit<Testimonial, "id" | "isActive" | "sortOrder"> &
  Partial<Pick<Testimonial, "isActive" | "sortOrder">>;

const STORAGE_KEY = "flyhajj_site_v3";
const PACKAGES_STORAGE_KEY = "flyhajj_packages_v3";
const TESTIMONIALS_STORAGE_KEY = "flyhajj_testimonials_v3";
const LEGACY_KEYS = [
  "flyhajj_site",
  "flyhajj_packages",
  "flyhajj_packages_v2",
  "flyhajj_testimonials",
  "flyhajj_testimonials_v2",
  "flyHajj_contactInfo",
  "flyHajj_packages",
];

const defaultData: SiteData = { ...SITE_INFO };
const defaultTestimonials: Testimonial[] = TESTIMONIALS.map((t) => ({ ...t }));
const defaultPackages: Package[] = PACKAGES;

type Ctx = {
  siteData: SiteData;
  updateSiteData: (patch: Partial<SiteData>) => void;
  packages: Package[];
  updatePackageGallery: (pkgId: string, slot: PackageGallerySlot, image: string) => void;
  testimonials: Testimonial[];
  addTestimonial: (t: TestimonialInput) => void;
  updateTestimonial: (id: number, patch: Partial<Testimonial>) => void;
  deleteTestimonial: (id: number) => void;
};

const SiteContext = createContext<Ctx | null>(null);

function readStored<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed == null) return null;
    if (Array.isArray(parsed) && parsed.length === 0) return null;
    return parsed as T;
  } catch {
    return null;
  }
}

function cleanupLegacyKeys() {
  if (typeof window === "undefined") return;
  LEGACY_KEYS.forEach((k) => {
    try {
      window.localStorage.removeItem(k);
    } catch {
      /* ignore */
    }
  });
}

function mergePackages(saved: unknown): Package[] {
  if (Array.isArray(saved)) {
    const bySavedId = new Map<string, Package>(
      (saved as Package[]).map((p) => [p.id, p]),
    );
    return defaultPackages.map((p) => {
      const s = bySavedId.get(p.id);
      return s ? { ...p, gallery: s.gallery ?? p.gallery } : p;
    });
  }
  return defaultPackages;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  // Initialize synchronously from hardcoded defaults so SSR and the first
  // client render always match. localStorage overrides are applied after mount.
  const [siteData, setSiteData] = useState<SiteData>(defaultData);
  const [packages, setPackages] = useState<Package[]>(defaultPackages);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(defaultTestimonials);

  useEffect(() => {
    cleanupLegacyKeys();
    // Force fresh contact defaults from siteData.ts by clearing stale site overrides.
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    const storedPackages = readStored<Package[]>(PACKAGES_STORAGE_KEY);
    if (storedPackages) setPackages(mergePackages(storedPackages));
    const storedTestimonials = readStored<Testimonial[]>(TESTIMONIALS_STORAGE_KEY);
    if (storedTestimonials) setTestimonials(storedTestimonials);
  }, []);

  const updateSiteData = (patch: Partial<SiteData>) => {
    setSiteData((prev) => {
      const merged = { ...prev, ...patch };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      } catch (e) {
        console.error("Save failed:", e);
      }
      return merged;
    });
  };

  const updatePackageGallery = (pkgId: string, slot: PackageGallerySlot, image: string) => {
    setPackages((prev) => {
      const next = prev.map((p) =>
        p.id === pkgId
          ? { ...p, gallery: { ...(p.gallery ?? { img1: "", img2: "", img3: "" }), [slot]: image } }
          : p,
      );
      try {
        window.localStorage.setItem(PACKAGES_STORAGE_KEY, JSON.stringify(next));
      } catch (e) {
        console.error("Save failed:", e);
      }
      return next;
    });
  };

  const persistTestimonials = (next: Testimonial[]) => {
    try {
      window.localStorage.setItem(TESTIMONIALS_STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.error("Save failed:", e);
    }
  };

  const addTestimonial = (t: TestimonialInput) => {
    setTestimonials((prev) => {
      const next: Testimonial[] = [
        ...prev,
        {
          id: Date.now(),
          name: t.name,
          designation: t.designation,
          company: t.company,
          review: t.review,
          rating: t.rating,
          photo: t.photo,
          isFeatured: !!t.isFeatured,
          isActive: t.isActive ?? true,
          sortOrder: t.sortOrder ?? prev.length + 1,
        },
      ];
      persistTestimonials(next);
      return next;
    });
  };

  const updateTestimonial = (id: number, patch: Partial<Testimonial>) => {
    setTestimonials((prev) => {
      const next = prev.map((t) => (t.id === id ? { ...t, ...patch } : t));
      persistTestimonials(next);
      return next;
    });
  };

  const deleteTestimonial = (id: number) => {
    setTestimonials((prev) => {
      const next = prev.filter((t) => t.id !== id);
      persistTestimonials(next);
      return next;
    });
  };

  return (
    <SiteContext.Provider
      value={{
        siteData,
        updateSiteData,
        packages,
        updatePackageGallery,
        testimonials,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSiteData must be inside SiteProvider");
  return ctx;
}
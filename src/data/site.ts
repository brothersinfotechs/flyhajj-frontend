import { SITE_INFO } from "./siteInfo.js";

export const site = {
  name: SITE_INFO.company,
  tagline: SITE_INFO.tagline,
  arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْك",
  phone: SITE_INFO.phone1,
  email: SITE_INFO.email,
  address: SITE_INFO.address,
  socials: {
    facebook: SITE_INFO.facebook,
    instagram: SITE_INFO.instagram,
    twitter: "#",
    youtube: SITE_INFO.youtube,
  },
};

export const stats = [
  { value: 500, suffix: "+", label: "Pilgrims Served" },
  { value: 1000, suffix: "+", label: "Journeys Completed" },
  { value: 10, suffix: "+", label: "Years of Service" },
  { value: 50, suffix: "+", label: "Team Members" },
];

export const services = [
  {
    icon: "Plane",
    title: "Visa & Travel",
    desc: "End-to-end visa assistance, flights, and ground transfers handled by our specialists.",
  },
  {
    icon: "Hotel",
    title: "Premium Stays",
    desc: "5-star hotels steps from the Haram in Makkah and the Prophet's Mosque in Madinah.",
  },
  {
    icon: "Compass",
    title: "Guided Ziyarat",
    desc: "Scholarly guides accompany every group through the rites and historic sites.",
  },
];

export const team = [
  { name: "Imam Yusuf Karim", role: "Spiritual Director", img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80" },
  { name: "Aisha Rahman", role: "Operations Lead", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80" },
  { name: "Bilal Ahmed", role: "Travel Coordinator", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80" },
  { name: "Fatima Noor", role: "Guest Relations", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80" },
];
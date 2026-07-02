import { packages as defaultPackages, PACKAGE_GALLERY_PLACEHOLDER, type Package } from "./packages";

export { PACKAGE_GALLERY_PLACEHOLDER };
export type { Package };

export const PACKAGES: Package[] = defaultPackages;

export type SiteInfo = {
  companyName: string;
  tagline: string;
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
  copyright: string;
};

export const SITE_INFO: SiteInfo = {
  companyName: "Fly Hajj Aviation",
  tagline: "A Prestigious Segment of AUTOS",
  phone1: "+880 1670-817818",
  phone2: "",
  whatsapp: "+8801737600000",
  email: "flyhajjaviation@gmail.com",
  address: "Unicorn Plaza, Gulshan-2, Dhaka-1212, Bangladesh",
  facebook: "https://facebook.com/flyhajj",
  youtube: "",
  instagram: "",
  officeHours: "Sat-Thu: 9:00 AM - 8:00 PM",
  mapEmbed: "",
  copyright: "© 2026 Fly Hajj Aviation. All Rights Reserved.",
};

export type TestimonialSeed = {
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

export const TESTIMONIALS: TestimonialSeed[] = [
  {
    id: 1,
    name: "আব্দুল করিম",
    designation: "ব্যবসায়ী",
    company: "ঢাকা",
    review:
      "আলহামদুলিল্লাহ। Fly Hajj Aviation এর সেবা অসাধারণ ছিল। হোটেল, খাবার, যানবাহন সব কিছু নিখুঁত ছিল। সবাইকে recommend করছি।",
    rating: 5,
    photo: "",
    isFeatured: true,
    isActive: true,
    sortOrder: 1,
  },
  {
    id: 2,
    name: "ফাতেমা বেগম",
    designation: "গৃহিণী",
    company: "চট্টগ্রাম",
    review:
      "Scholar guided group অনেক উপকারী ছিল। হজ্জের প্রতিটি ধাপে সহায়তা পেয়েছি। JazakAllahu Khayran Fly Hajj কে।",
    rating: 5,
    photo: "",
    isFeatured: true,
    isActive: true,
    sortOrder: 2,
  },
  {
    id: 3,
    name: "মোহাম্মদ রহিম",
    designation: "শিক্ষক",
    company: "সিলেট",
    review:
      "Fly Hajj Aviation এর সাথে হজ্জ করে জীবনের সেরা অভিজ্ঞতা হয়েছে। সবকিছু professionally handle করেছে।",
    rating: 5,
    photo: "",
    isFeatured: true,
    isActive: true,
    sortOrder: 3,
  },
  {
    id: 4,
    name: "নাসরিন আক্তার",
    designation: "ডাক্তার",
    company: "রাজশাহী",
    review:
      "মক্কা ও মদিনায় হোটেল ছিল হারামের কাছে। খাবার মানসম্পন্ন। ২৪ ঘণ্টা staff সহায়তা পেয়েছি।",
    rating: 5,
    photo: "",
    isFeatured: false,
    isActive: true,
    sortOrder: 4,
  },
  {
    id: 5,
    name: "কামাল হোসেন",
    designation: "প্রকৌশলী",
    company: "খুলনা",
    review:
      "Complementary Hajj kit এবং Educational programme অনেক সহায়ক ছিল। পরিবারসহ হজ্জ করেছি, কোনো সমস্যা হয়নি।",
    rating: 5,
    photo: "",
    isFeatured: false,
    isActive: true,
    sortOrder: 5,
  },
];
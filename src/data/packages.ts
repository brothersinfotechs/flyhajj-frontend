export type Package = {
  id: string;
  name: string;
  type: "Shifting" | "Non-Shifting";
  badge?: string;
  featured?: boolean;
  duration: string;
  quadPrice: string;
  doublePrice: string;
  hotelMakkah: { stars: number; name: string };
  hotelMadinah: { stars: number; name: string };
  features: string[];
  note?: string;
  gallery?: { img1: string; img2: string; img3: string };
};

const emptyGallery = { img1: "", img2: "", img3: "" };

export const packages: Package[] = [
  {
    id: "royal-pearl",
    name: "Royal Pearl Hajj Package",
    type: "Non-Shifting",
    badge: "Most Premium",
    featured: true,
    duration: "13-15 Days",
    quadPrice: "৳13,80,000",
    doublePrice: "৳15,50,000",
    hotelMakkah: { stars: 5, name: "Clock Tower / Safwah Tower" },
    hotelMadinah: { stars: 5, name: "Millennium Al Aqeeq / Frontel / Al Haram" },
    features: [
      "Round Trip Airfare (Dhaka to Saudi Arabia)",
      "Hajj Visa",
      "5 Star Hotel in Makkah & Madinah",
      "Complete Ground Transportation",
      "Religious Scholar & Group Leader",
      "All Meals During Hajj Rites",
      "Full Board Meals",
      "24 Hours Ground Staff Assistance",
      "Complementary Hajj Kit",
      "Educational & Spiritual Development Programme",
    ],
    note: "2.5 Lakh Taka extra for A Category Maktab (VIP Tent)",
    gallery: { ...emptyGallery },
  },
  {
    id: "platinum",
    name: "Platinum Hajj Package",
    type: "Shifting",
    badge: "Best Value",
    duration: "13-16 Days",
    quadPrice: "৳9,00,000",
    doublePrice: "৳10,70,000",
    hotelMakkah: { stars: 5, name: "Fairmont / Swissotel" },
    hotelMadinah: { stars: 5, name: "Millennium Al Aqeeq / Al Haram" },
    features: [
      "Round Trip Airfare Economy Class",
      "Hajj Visa",
      "5 Star Hotel in Makkah & Madinah",
      "Complete Ground Transportation",
      "Visit to Historical Places in Makkah & Madinah",
      "Religious Scholar & Group Leader",
      "All Meals During Hajj Rites",
      "Full Board Meals",
      "24 Hours Ground Staff Assistance",
      "Educational & Spiritual Development Programme",
    ],
    note: "2.5 Lakh Taka extra for A Category Maktab (VIP Tent)",
    gallery: { ...emptyGallery },
  },
  {
    id: "executive",
    name: "Executive Hajj Package",
    type: "Shifting",
    badge: "Popular Choice",
    duration: "23-25 Days (Customizable)",
    quadPrice: "৳8,20,000",
    doublePrice: "৳9,70,000",
    hotelMakkah: { stars: 5, name: "Clock Tower / Safwah Tower" },
    hotelMadinah: { stars: 3, name: "Sebal Al Masi / Safwath Al Madinah" },
    features: [
      "Round Trip Airfare (Dhaka to Saudi Arabia)",
      "Hajj Visa",
      "5 Star Hotel in Makkah",
      "3 Star Hotel in Madinah",
      "Complete Ground Transportation",
      "Religious Scholar & Group Leader",
      "All Meals During Hajj Rites",
      "Full Board Meals",
      "24 Hours Ground Staff Assistance",
      "Complementary Hajj Kit",
      "Educational & Spiritual Development Programme",
    ],
    note: "2.5 Lakh Taka extra for A Category Maktab (VIP Tent)",
    gallery: { ...emptyGallery },
  },
  {
    id: "premium",
    name: "Premium Hajj Package",
    type: "Non-Shifting",
    duration: "18-24 Days (Customizable)",
    quadPrice: "৳8,50,000",
    doublePrice: "৳10,30,000",
    hotelMakkah: { stars: 3, name: "Elaf Diamond / Elaf Khair" },
    hotelMadinah: { stars: 3, name: "Safwath Al Madinah / Sebal Al Masi" },
    features: [
      "Round Trip Airfare Economy Class",
      "Hajj Visa",
      "3 Star Hotel in Makkah & Madinah",
      "Complete Ground Transportation",
      "Visit to Historical Places in Makkah & Madinah",
      "Religious Scholar & Group Leader",
      "All Meals During Hajj Rites",
      "Full Board Meals",
      "24 Hours Ground Staff Assistance",
      "Educational & Spiritual Development Programme",
    ],
    note: "2.5 Lakh Taka extra for A Category Maktab (VIP Tent)",
    gallery: { ...emptyGallery },
  },
  {
    id: "silver",
    name: "Silver Hajj Package",
    type: "Shifting",
    badge: "Budget Friendly",
    duration: "28-33 Days (Customizable)",
    quadPrice: "৳6,70,000",
    doublePrice: "৳7,80,000",
    hotelMakkah: { stars: 3, name: "Nawarat Shams / Taj Al Raqi" },
    hotelMadinah: { stars: 3, name: "Rua Taibah / Jiwar Taiba" },
    features: [
      "Round Trip Airfare Economy Class",
      "Hajj Visa",
      "3 Star Hotel in Makkah & Madinah",
      "Complete Ground Transportation",
      "Visit to Historical Places in Makkah & Madinah",
      "Religious Scholar & Group Leader",
      "All Meals During Hajj Rites",
      "Full Board Meals",
      "Educational & Spiritual Development Programme",
    ],
    note: "2.5 Lakh Taka extra for A Category Maktab (VIP Tent)",
    gallery: { ...emptyGallery },
  },
];

export const PACKAGE_GALLERY_PLACEHOLDER =
  "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=800&q=80";
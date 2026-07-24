export interface PharmacyInfo {
  name: string;
  tagline: string;
  category: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  landmark: string;
  cityStatePincode: string;
  fullAddress: string;
  workingHoursWeekdays: string;
  workingHoursSunday: string;
  mapEmbedUrl: string;
  googleMapDirectionsUrl: string;
}

export const BUSINESS_INFO: PharmacyInfo = {
  name: "Jay Maa Gayatri Medical Hall",
  tagline: "Your Trusted Medical Store for Genuine Medicines & Healthcare Needs",
  category: "Pharmacy & Medical Store",
  phone: "+91 9931256364",
  whatsapp: "919931256364",
  email: "contact@jaymaagayatrimedical.com",
  address: "5W33+92P, Shakurabad",
  landmark: "Near Shakurabad Main Chowk, Hospital Road",
  cityStatePincode: "Shakurabad, Jehanabad District, Bihar - 804425",
  fullAddress: "5W33+92P, Main Chowk, Shakurabad, Jehanabad District, Bihar 804425",
  workingHoursWeekdays: "Monday - Saturday: 07:00 AM - 10:00 PM",
  workingHoursSunday: "Sunday: 08:00 AM - 08:00 PM (24/7 Emergency Support)",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14457.854!2d85.0!3d25.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f2d574e84b39a3%3A0x6b876d7249842a!2sShakurabad%2C%20Bihar%20804425!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  googleMapDirectionsUrl: "https://maps.google.com/?q=Jay+Maa+Gayatri+Medical+Hall+Shakurabad+Bihar+804425"
};

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
}

export const FEATURED_SERVICES: ServiceItem[] = [
  {
    id: "prescriptions",
    title: "Genuine Prescription Medicines",
    category: "Prescription Medicines",
    shortDesc: "100% authentic medicines directly sourced from authorized pharmaceutical distributors.",
    fullDesc: "We stock verified prescription pharmaceuticals across cardiology, diabetology, pulmonology, gastroenterology, antibiotics, and chronic care with valid batch numbers and clear expiry dates.",
    iconName: "Pill",
    features: ["Distributor Direct Sourcing", "Batch & Expiry Verified", "Proper Temperature Storage", "Prescription Dispensing"]
  },
  {
    id: "otc-first-aid",
    title: "OTC Medicines & First Aid",
    category: "OTC Medicines",
    shortDesc: "Comprehensive over-the-counter range for fever, cough, acidity, pain relief, and emergency kits.",
    fullDesc: "Immediate relief formulations including antacids, analgesics, cold medications, antiseptics, bandages, burn care, and complete emergency first aid box kits for homes and businesses.",
    iconName: "ShieldAlert",
    features: ["Instant Availability", "First Aid Kits", "Pain Relief & Antacids", "Cough & Cold Remedies"]
  },
  {
    id: "health-devices",
    title: "Digital Health Devices & Monitors",
    category: "Health Devices",
    shortDesc: "Top-brand Blood Pressure monitors, Digital Glucometers, Oximeters, and Thermometers.",
    fullDesc: "Accurate diagnostic devices from leading brands like Omron, Accu-Chek, Dr. Morepen, and Hicks. We also assist local residents with basic device usage guidance and testing.",
    iconName: "Activity",
    features: ["Digital BP Monitors", "Glucometer & Strips", "Pulse Oximeters", "Warranty Supported"]
  },
  {
    id: "surgical-supplies",
    title: "Surgical Supplies & Dressings",
    category: "Surgical Equipment",
    shortDesc: "Sterile gauze, cotton rolls, surgical tapes, disposable syringes, gloves, and wound care items.",
    fullDesc: "Hospital-grade sterile surgical disposables, crepe bandages, antiseptic solutions, catheters, IV sets, and specialized post-operative care items.",
    iconName: "Stethoscope",
    features: ["Sterile Disposables", "Wound Dressings", "Bandages & Tapes", "Post-Op Essentials"]
  },
  {
    id: "baby-mom-care",
    title: "Baby Care & Infant Nutrition",
    category: "Baby Care",
    shortDesc: "Trusted baby food, infant formula, dermatologically safe baby lotions, wipes, and diapers.",
    fullDesc: "Carefully curated products for newborns and mothers, including Pampers, Sebamed, Himalaya Baby Care, Lactogen, Cerelac, breast pumps, and maternity health drinks.",
    iconName: "Baby",
    features: ["Infant Nutrition", "Sensitive Skin Lotions", "Premium Diapers & Wipes", "Maternity Wellness"]
  },
  {
    id: "supplements-herbal",
    title: "Health Supplements & Nutrition",
    category: "Supplements",
    shortDesc: "Multivitamins, calcium, protein powders, immunity boosters, and certified Ayurvedic syrups.",
    fullDesc: "Nutritional support for all age groups, including Revital, Becosules, Dabur Chyawanprash, Himalaya herbal remedies, protein supplements, and joint care formulas.",
    iconName: "Sparkles",
    features: ["Multivitamin Capsules", "Immunity Boosters", "Ayurvedic Liver & Digestion", "Protein Powders"]
  }
];

export interface GalleryItem {
  id: string;
  title: string;
  category: "Store View" | "Medicine Shelves" | "Health Devices" | "Baby Care" | "Products";
  imageUrl: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Store Exterior & Front View",
    category: "Store View",
    imageUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=1000",
    caption: "Jay Maa Gayatri Medical Hall entrance at Shakurabad Main Chowk"
  },
  {
    id: "gal-2",
    title: "Organized Prescription Shelves",
    category: "Medicine Shelves",
    imageUrl: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=1000",
    caption: "Clean, temperature-controlled and categorised medicine storage racks"
  },
  {
    id: "gal-3",
    title: "Digital BP & Glucose Testing Section",
    category: "Health Devices",
    imageUrl: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&q=80&w=1000",
    caption: "Genuine diagnostic health monitors and test strip supplies"
  },
  {
    id: "gal-4",
    title: "Baby Care & Infant Nutrition Counter",
    category: "Baby Care",
    imageUrl: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=1000",
    caption: "Complete range of baby diapers, wipes, dermatological soaps and formulas"
  },
  {
    id: "gal-5",
    title: "Surgical Supplies & First Aid Counter",
    category: "Products",
    imageUrl: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&q=80&w=1000",
    caption: "Sterile surgical disposables, bandages, antiseptics and dressings"
  },
  {
    id: "gal-6",
    title: "Wellness & Ayurvedic Supplements",
    category: "Products",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=1000",
    caption: "Authentic herbal remedies, immunity boosters and daily vitamins"
  }
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "Are all medicines at Jay Maa Gayatri Medical Hall 100% genuine?",
    answer: "Yes, absolutely! Every single medicine and healthcare product sold at Jay Maa Gayatri Medical Hall is directly sourced from authorized pharmaceutical distributors with batch details and valid expiry dates."
  },
  {
    question: "How can I order medicines on WhatsApp?",
    answer: "Simply click the 'WhatsApp Order' button on our website or text us at 9931256364. You can send your prescription photo or list of medicines, customer name, and delivery address to get instant confirmation."
  },
  {
    question: "What are your store operating hours in Shakurabad?",
    answer: "We are open Monday to Saturday from 07:00 AM to 10:00 PM, and Sundays from 08:00 AM to 08:00 PM. We also provide emergency guidance over phone/WhatsApp."
  },
  {
    question: "Do you offer discounts on prescription medicines?",
    answer: "Yes, we offer fair and affordable prices with regular discounts on branded and quality generic prescription medicines for local families in Shakurabad and surrounding areas."
  },
  {
    question: "Do you sell medical devices like BP monitors and Glucometers?",
    answer: "Yes! We stock certified digital BP monitors, glucose meters, pulse oximeters, digital thermometers, nebulizers, and replacement test strips with manufacturer warranties."
  },
  {
    question: "Can I check medicine availability online before visiting?",
    answer: "Yes! Use our 'Medicine Stock Checker' on the Services page of this website to instantly search medicine availability and stock status."
  }
];

export interface HealthTip {
  id: string;
  title: string;
  category: string;
  snippet: string;
  date: string;
  readTime: string;
  imageUrl: string;
}

export const HEALTH_TIPS: HealthTip[] = [
  {
    id: "tip-1",
    title: "How to Safely Store Medicines at Home",
    category: "Medicine Safety",
    snippet: "Learn why damp bathrooms and direct sunlight spoil pills, and how to maintain proper cold-chain storage for insulin and syrups.",
    date: "July 20, 2026",
    readTime: "3 min read",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "tip-2",
    title: "Essential First Aid Kit Items for Every Family",
    category: "Emergency Care",
    snippet: "A checklist of must-have items in your home medical kit including antiseptics, sterile gauze, ORS sachets, and digital thermometers.",
    date: "July 12, 2026",
    readTime: "4 min read",
    imageUrl: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "tip-3",
    title: "Understanding Blood Pressure Readings at Home",
    category: "Chronic Care",
    snippet: "Tips for accurate home digital BP monitoring, optimal posture during measurements, and when to consult a physician immediately.",
    date: "June 28, 2026",
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&q=80&w=800"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "100% Genuine Medicines",
    desc: "Strict sourcing from licensed pharma distributors. Zero fake or substandard drugs.",
    icon: "ShieldCheck"
  },
  {
    title: "Fast WhatsApp Ordering",
    desc: "Upload prescription photo on WhatsApp 9931256364 for quick stock confirmation.",
    icon: "MessageSquare"
  },
  {
    title: "Affordable Local Pricing",
    desc: "Fair pricing and special discounts on long-term chronic disease medications.",
    icon: "Tag"
  },
  {
    title: "Experienced Pharmacist Care",
    desc: "Friendly, helpful guidance on dosage instructions, precautions, and food interactions.",
    icon: "UserCheck"
  },
  {
    title: "Complete Healthcare Range",
    desc: "From infant care to elderly medical equipment, surgicals, and wellness supplements.",
    icon: "Layers"
  },
  {
    title: "Central Shakurabad Location",
    desc: "Easily accessible store location at Main Chowk with convenient parking & pickup.",
    icon: "MapPin"
  }
];

export const TIMELINE_MILESTONES = [
  {
    year: "2012",
    title: "Established in Shakurabad",
    description: "Started Jay Maa Gayatri Medical Hall with a core pledge to serve local families with genuine, high-quality pharmaceuticals."
  },
  {
    year: "2016",
    title: "Expanded Surgical & Device Division",
    description: "Introduced digital BP monitors, glucometers, surgical dressings, and emergency medical kits."
  },
  {
    year: "2020",
    title: "Continuous Community Support",
    description: "Maintained uninterrupted supply of essential medicines, masks, sanitizers, and oximeters during critical health waves."
  },
  {
    year: "2024",
    title: "Digital WhatsApp Ordering",
    description: "Launched WhatsApp prescription ordering service to provide rapid medicine dispatch for elderlies and rural families."
  },
  {
    year: "Present",
    title: "Trusted Healthcare Landmark",
    description: "Serving over 10,000+ satisfied families across Shakurabad and Jehanabad district with total trust and digital inventory access."
  }
];

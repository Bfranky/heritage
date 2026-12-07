export const HARRITAGE = {
  name: "Harritage Farms",
  city: "Calabar",
  state: "Cross River State",
  address: "7 Onitsha St, off Mbukpa Street, Efut Abua, Calabar 540281, Cross River",
  phonePrimary: "0803 525 4362",
  phonePrimaryHref: "tel:+2348035254362",
  phoneSecondary: "0805 187 8995",
  phoneSecondaryHref: "tel:+2348051878995",
  whatsappNumber: "2348035254362",
  email: "admin@harritagefarms.com",
  hoursMaps: "Open 24 Hours (Monday – Sunday)",
  hoursDispatch: "7:00 AM – 5:00 PM Standard Dispatch",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=7+Onitsha+St+off+Mbukpa+Street+Efut+Abua+Calabar+540281+Cross+River",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${HARRITAGE.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export type CatalogCategory = "poultry" | "equipment" | "advisory";

export interface CatalogItem {
  id: string;
  category: CatalogCategory;
  categoryLabel: string;
  title: string;
  unitHint: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
}

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "quail-birds",
    category: "poultry",
    categoryLabel: "Poultry & Quail",
    title: "Quail Birds (Point-of-Lay ~41 Days)",
    unitHint: "Per bird or batch",
    description:
      "Healthy, well-raised quail birds including point-of-lay birds around 41 days old, ready for immediate egg production or table supply.",
    highlights: ["Point-of-lay (~41 days)", "Retail & bulk batches", "Waybill available"],
    image: "/images/quail-birds.svg",
    alt: "Quail birds supplied by Harritage Farms (sample visual)",
  },
  {
    id: "quail-eggs",
    category: "poultry",
    categoryLabel: "Poultry & Quail",
    title: "Fresh Quail Eggs",
    unitHint: "Per crate / tray",
    description:
      "Nutrient-rich, farm-fresh quail eggs packed securely for households, stores, hospitals, bakeries, and restaurants.",
    highlights: ["Fresh daily collection", "Secure crate packing", "Store & hospital supply"],
    image: "/images/quail-eggs.svg",
    alt: "Fresh speckled quail eggs in trays (sample visual)",
  },
  {
    id: "day-old-broilers",
    category: "poultry",
    categoryLabel: "Poultry & Quail",
    title: "Day-Old Broilers",
    unitHint: "Per carton / batch",
    description:
      "Strong, active day-old broiler chicks sourced for fast growth and reliable flock performance on your farm.",
    highlights: ["Active, healthy stock", "Farm & commercial orders", "Calabar & waybill"],
    image: "/images/broilers.svg",
    alt: "Day-old broiler chicks (sample visual)",
  },
  {
    id: "turkeys",
    category: "poultry",
    categoryLabel: "Poultry & Quail",
    title: "Turkeys",
    unitHint: "Per bird / bulk",
    description:
      "Healthy turkeys raised for households, hotels, restaurants, event caterers, and festive or bulk food orders.",
    highlights: ["Well-fed stock", "Hotels & caterers", "Pickup or delivery"],
    image: "/images/turkeys.svg",
    alt: "Turkeys raised at Harritage Farms (sample visual)",
  },
  {
    id: "battery-cages",
    category: "equipment",
    categoryLabel: "Cages & Equipment",
    title: "Galvanized Battery Cages (Complete Setup)",
    unitHint: "Custom tier & bird capacity",
    description:
      "Locally fabricated galvanized battery cages fitted with water tanks, nipple drinkers, and feeders—built to last and easy to clean.",
    highlights: [
      "Water tank + nipple drinkers",
      "Feeders included",
      "Site visit for sizing",
    ],
    image: "/images/battery-cage.svg",
    alt: "Galvanized poultry battery cage with drinkers and feeders (sample visual)",
  },
  {
    id: "quail-advisory",
    category: "advisory",
    categoryLabel: "Advisory & Software",
    title: "Quail Business Plans, Software & Guides",
    unitHint: "Digital & consultation",
    description:
      "Practical quail farming business plans, farm management software, and step-by-step guides to help new and growing farmers stay profitable.",
    highlights: [
      "Quail business plans",
      "Farm management software",
      "Practical setup guides",
    ],
    image: "/images/advisory.svg",
    alt: "Quail farming business plan and management software (sample visual)",
  },
];

export const CUSTOMER_SECTORS = [
  "Households & Individuals",
  "Retail Stores",
  "Hospitals",
  "Schools",
  "Restaurants",
  "Hotels",
  "Bakeries",
];

export type OrderStatus = "Processing" | "Carving" | "Shipped" | "Delivered" | "Cancelled";

export interface AccountOrder {
  id: string;
  date: string;
  status: OrderStatus;
  total: number;
  eta?: string;
  items: { name: string; image: string; qty: number; price: number; slug: string }[];
}

export const ACCOUNT_ORDERS: AccountOrder[] = [
  {
    id: "TC-849201",
    date: "28 Nov 2026",
    status: "Shipped",
    total: 32498,
    eta: "Arriving 10 Dec 2026",
    items: [
      { name: "Handcrafted Teak Wood Lord Ganesha Idol", image: "/category/Wooden_Ganesha_Shelf_Display.png", qty: 1, price: 14999, slug: "teak-wood-ganesha-idol" },
      { name: "Opulent Lakshmi Prosperity Wooden Statue", image: "/category/Wooden_Lakshmi_Lifestyle.png", qty: 1, price: 17999, slug: "opulent-lakshmi-prosperity-statue" },
    ],
  },
  {
    id: "TC-847760",
    date: "19 Nov 2026",
    status: "Processing",
    total: 3999,
    eta: "Dispatching in 2 days",
    items: [
      { name: "Organic End-Grain Walnut Serving & Cutting Board", image: "/category/Wooden_Chopping_Board_Overhead.png", qty: 1, price: 3999, slug: "organic-end-grain-walnut-board" },
    ],
  },
  {
    id: "TC-831045",
    date: "02 Sep 2026",
    status: "Delivered",
    total: 12499,
    items: [
      { name: "Royal Heritage Hand-Carved Wooden Elephant", image: "/category/Wooden_Elephant_Lifestyle.png", qty: 1, price: 12499, slug: "royal-heritage-wooden-elephant" },
    ],
  },
  {
    id: "TC-812390",
    date: "14 Apr 2026",
    status: "Delivered",
    total: 19499,
    items: [
      { name: "Artisan Carved Lord Krishna Figurine", image: "/category/Wooden_Krishna_Lifestyle_Shot.png", qty: 1, price: 19499, slug: "artisan-carved-krishna-figurine" },
    ],
  },
];

export interface SavedAddress {
  id: string;
  label: string;
  name: string;
  phone: string;
  lines: string[];
  isDefault?: boolean;
}

export const SAVED_ADDRESSES: SavedAddress[] = [
  { id: "home", label: "Home", name: "Ramesh Sharma", phone: "+91 98765 43210", lines: ["42, Jasmine Residency, 4th Cross", "Indiranagar", "Bengaluru, Karnataka 560038"], isDefault: true },
  { id: "office", label: "Office", name: "Ramesh Sharma", phone: "+91 98765 43210", lines: ["Floor 7, Prestige Tech Park", "Outer Ring Road, Marathahalli", "Bengaluru, Karnataka 560103"] },
  { id: "parents", label: "Parents", name: "Sunita Sharma", phone: "+91 91234 56780", lines: ["B-12, Shanti Kunj", "Civil Lines", "Jaipur, Rajasthan 302006"] },
];

export interface CustomCommission {
  id: string;
  title: string;
  timber: string;
  size: string;
  started: string;
  stage: number; // index into COMMISSION_STAGES
  image: string;
  quote: number;
  note: string;
}

export const COMMISSION_STAGES = ["Brief", "Design Approved", "Rough-Out", "Detail Carving", "Finishing", "Dispatched"];

export const CUSTOM_COMMISSIONS: CustomCommission[] = [
  { id: "CA-2026-118", title: "Family Shrine Ganesha with Prabhavali", timber: "Solid Burma Teak", size: '24" × 16" × 10"', started: "03 Nov 2026", stage: 3, image: "/category/Wooden_Ganesha_Shelf_Display.png", quote: 48500, note: "Ornament detailing on the crown is underway. Next video update expected 12 Dec." },
  { id: "CA-2026-074", title: "Corporate Excellence Awards (×25)", timber: "Rosewood (Sheesham)", size: '10" × 6" plaque', started: "18 Jul 2026", stage: 5, image: "/category/Wooden_Elephant_Lifestyle.png", quote: 112500, note: "Delivered to Pune office on 22 Aug 2026." },
];

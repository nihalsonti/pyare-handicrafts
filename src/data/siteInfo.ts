export const SITE_DOMAIN = 'https://[DOMAIN]';
export const WHATSAPP_NUMBER = '919999411170';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const STORE_EMAIL = 'rajivkochar64@gmail.com';

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export interface BranchInfo {
  id: 'kundli' | 'delhi';
  roleLabel: string;
  name: string;
  proprietor?: string;
  subtitle: string;
  address: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode?: string;
  phones: string[];
  schemaPhones: string[];
  telPrimary: string;
  directionsUrl: string;
  mapEmbedUrl: string;
}

export const BRANCHES: BranchInfo[] = [
  {
    id: 'kundli',
    roleLabel: 'Main Branch · Kundli Retail Showroom',
    name: 'Pyare Handicraft',
    subtitle: 'Shaping your home needs — Bedsheets, blankets, mattresses, curtains & carpets',
    address: 'Shop No. 18, Rodeo Drive Mall, TDI City, Sector-61, Kundli, Distt. Sonipat, Haryana',
    streetAddress: 'Shop No. 18, Rodeo Drive Mall, TDI City, Sector-61',
    addressLocality: 'Kundli, Distt. Sonipat',
    addressRegion: 'Haryana',
    phones: ['9999954654', '9999411170', '7982897996', '9555581106'],
    schemaPhones: ['+91-9999954654', '+91-9999411170', '+91-7982897996', '+91-9555581106'],
    telPrimary: '+919999411170',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rodeo+Drive+Mall+TDI+City+Sector+61+Kundli+Sonipat+Haryana',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Rodeo%20Drive%20Mall%20TDI%20City%20Kundli%20Sonipat%20Haryana&t=&z=14&ie=UTF8&iwloc=&output=embed',
  },
  {
    id: 'delhi',
    roleLabel: 'Second Branch · Wholesale Hub',
    name: 'Balaji Handlooms',
    proprietor: 'Prop. Rajeev Kochar',
    subtitle: 'Wholesale dealers in Bed Sheets, Blankets & Towel Sets',
    address: '4524, Krishna Bazar, Cloth Market, Delhi-110006',
    streetAddress: '4524, Krishna Bazar, Cloth Market',
    addressLocality: 'Delhi',
    addressRegion: 'Delhi',
    postalCode: '110006',
    phones: ['011-45221117', '9999411170', '9555581106', '7082771170'],
    schemaPhones: ['+91-11-45221117', '+91-9999411170', '+91-9555581106', '+91-7082771170'],
    telPrimary: '+911145221117',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=4524+Krishna+Bazar+Cloth+Market+Chandni+Chowk+Delhi+110006',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Krishna%20Bazar%20Cloth%20Market%20Delhi%20110006&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
];

export interface ShopGalleryItem {
  id: string;
  src: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
}

export const SHOP_GALLERY: ShopGalleryItem[] = [
  {
    id: 'shopfront-close',
    src: '/images/shopfront-close.webp',
    caption: 'Storefront & Entrance',
    alt: 'Pyare Handicraft storefront signage and glass entrance at Shop No. 18, Rodeo Drive Mall, TDI City, Kundli',
    width: 1000,
    height: 1000,
  },
  {
    id: 'interior-main',
    src: '/images/interior-main.webp',
    caption: 'Main Showroom Floor',
    alt: 'Inside Pyare Handicraft main showroom floor with curtains on the left, carpets in the centre, and shelving ahead',
    width: 1000,
    height: 1000,
  },
  {
    id: 'towels-wall',
    src: '/images/towels-wall.webp',
    caption: 'Towels & Gift Sets Wall',
    alt: 'Wall shelves behind the counter stocked with folded towels, bedding gift boxes, and wrapped handloom packs',
    width: 1000,
    height: 1000,
  },
  {
    id: 'aisle',
    src: '/images/aisle.webp',
    caption: 'Showroom Centre Aisle',
    alt: 'Central showroom aisle lined with packaged bedsheets, blankets, and gift sets on wooden and steel shelving',
    width: 1000,
    height: 1000,
  },
  {
    id: 'bedding-shelves',
    src: '/images/bedding-shelves.webp',
    caption: 'Bedsheet & Bedding Shelves',
    alt: 'Bedding shelves at Pyare Handicraft displaying boxed bedsheet sets, folded sheets, and quilt packs',
    width: 1000,
    height: 1000,
  },
  {
    id: 'blankets-section',
    src: '/images/blankets-section.webp',
    caption: 'Blankets & Winter Racks',
    alt: 'Tall racks of embossed mink blankets, comforter bags, and stacked pillows inside Pyare Handicraft Kundli',
    width: 1000,
    height: 1000,
  },
  {
    id: 'comforters-display',
    src: '/images/comforters-display.webp',
    caption: 'Comforters & Gift Packs',
    alt: 'Zippered blanket bags, towel boxes, and boxed comforter sets displayed along the showroom floor',
    width: 1000,
    height: 1000,
  },
  {
    id: 'mattresses',
    src: '/images/mattresses.webp',
    caption: 'Mattresses & Carpets Corner',
    alt: 'Stacked sleeping and folding mattresses beside rolled living room carpets at Pyare Handicraft Kundli',
    width: 1000,
    height: 1000,
  },
  {
    id: 'curtains-counter',
    src: '/images/curtains-counter.webp',
    caption: 'Curtains Wall & Counter',
    alt: 'Full curtain display wall in varied shades behind the main service counter with folded rugs and blankets',
    width: 1000,
    height: 1000,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Where is Pyare Handicraft?',
    answer:
      'Pyare Handicraft is located at Shop No. 18, Rodeo Drive Mall, TDI City, Sector-61, Kundli, Distt. Sonipat, Haryana. Our second branch, Balaji Handlooms, is at 4524, Krishna Bazar, Cloth Market, Delhi-110006.',
  },
  {
    question: 'What products does it sell?',
    answer:
      'Pyare Handicraft sells bedsheets, blankets, mattresses, folding mattresses, pillows, towels, curtains, foot mats, carpets, table linen, and cushion covers.',
  },
  {
    question: 'What is the starting price of bedsheets, blankets and mattresses?',
    answer:
      'Bedsheets start from ₹265, blankets start from ₹350, mattresses start from ₹650, and folding mattresses are ₹2,800.',
  },
  {
    question: 'How can I enquire on WhatsApp?',
    answer:
      'Tap any "Enquire on WhatsApp" button on the site or message +91 9999411170 directly via https://wa.me/919999411170. Product buttons and forms pre-fill your enquiry details automatically.',
  },
  {
    question: 'Where can I buy wholesale?',
    answer:
      'You can buy wholesale bedsheets, blankets, and towel sets from our second branch, Balaji Handlooms (Prop. Rajeev Kochar), at 4524, Krishna Bazar, Cloth Market, Delhi-110006, or submit an enquiry on the Wholesale page.',
  },
];

export type PageId = 'home' | 'products' | 'wholesale' | 'branches' | 'contact';

export const PAGE_PATHS: Record<PageId, string> = {
  home: '/',
  products: '/products',
  wholesale: '/wholesale',
  branches: '/branches',
  contact: '/contact',
};

export const PAGE_LABELS: Record<PageId, string> = {
  home: 'Home',
  products: 'Products',
  wholesale: 'Wholesale',
  branches: 'Our Branches',
  contact: 'Contact',
};

export const PAGE_SEO: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'Pyare Handicraft | Bedsheets, Blankets, Mattresses & Curtains in Kundli, Sonipat',
    description:
      'Pyare Handicraft at Rodeo Drive Mall, TDI City, Kundli, Sonipat — bedsheets from ₹265, blankets from ₹350, mattresses, and curtains. An initiative by Balaji Handlooms, wholesale bedsheets in Delhi.',
  },
  products: {
    title: 'Products | Bedsheets, Blankets, Mattresses & Curtains in Kundli — Pyare Handicraft',
    description:
      'Browse bedsheets, blankets, mattresses, folding mattresses, pillows, towels, curtains, foot mats, carpets, table linen, and cushion covers at Pyare Handicraft, TDI City, Kundli, Sonipat.',
  },
  wholesale: {
    title: 'Wholesale Bedsheets in Delhi | Balaji Handlooms, Chandni Chowk',
    description:
      'Buy wholesale bedsheets in Delhi, blankets, and towel sets from Balaji Handlooms (Prop. Rajeev Kochar), 4524, Krishna Bazar, Cloth Market, Delhi-110006.',
  },
  branches: {
    title: 'Our Branches | Pyare Handicraft Kundli & Balaji Handlooms Delhi',
    description:
      'Visit Pyare Handicraft at Shop No. 18, Rodeo Drive Mall, TDI City, Sector-61, Kundli, Sonipat or Balaji Handlooms at 4524, Krishna Bazar, Cloth Market, Delhi-110006.',
  },
  contact: {
    title: 'Contact Pyare Handicraft Kundli & Balaji Handlooms Delhi',
    description:
      'Contact Pyare Handicraft in Kundli, Sonipat and Balaji Handlooms in Cloth Market, Delhi via WhatsApp (+91 9999411170), phone, or email (rajivkochar64@gmail.com).',
  },
};

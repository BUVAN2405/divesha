import { Product } from '../types/supabase';
import { RackItem } from '../utils/sareeUtils';

export interface CatalogProduct {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: 'Silk Sarees' | 'Half Sarees' | 'Couture Corsets' | 'Indo-Western Corsets';
  itemType: 'corset' | 'saree';
  type: 'traditional' | 'indowestern';
  price: number;
  fabric: string;
  color: string;
  weave: string;
  description: string;
  badge?: string;
  thumbnail_url: string;
  images: string[];
  in_stock: boolean;
  showInGrid?: boolean;
  showInRack?: boolean;
}

const STUDIO_1 = '/assets/images/studio_look_1.jpg';
const STUDIO_2 = '/assets/images/studio_look_2.jpg';
const STUDIO_3 = '/assets/images/studio_look_3.jpg';
const STUDIO_4 = '/assets/images/studio_look_4.jpg';

const BASE_TIME = Date.now();

/**
 * Single Source of Truth for Divesha Seelai catalog products.
 * Used across Product Grid, Hanger Rail, Product Detail Page, and Supabase fallback seeds.
 */
export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'prod-nl-001',
    code: 'NL-001',
    name: 'Copper Brocade Corset',
    subtitle: 'Bespoke Metallic Zari Brocade & Draped Satin Dhoti',
    category: 'Couture Corsets',
    itemType: 'corset',
    type: 'traditional',
    price: 6499,
    fabric: 'Metallic Zari Brocade & Silk Lining',
    color: 'Burnished Copper & Obsidian',
    weave: 'Hand-Boned 12-Point Silk Corsetry',
    description:
      'Signature sweetheart hand-boned copper brocade corset tailored for effortless pairing with silk sarees or draped dhoti skirts.',
    badge: 'Signature Atelier',
    thumbnail_url: STUDIO_2,
    images: [STUDIO_2, STUDIO_4],
    in_stock: true,
    showInGrid: true,
    showInRack: true,
  },
  {
    id: 'prod-nl-007',
    code: 'NL-007',
    name: 'Hammered Copper Gala Bustier',
    subtitle: 'Heavy Brocade with Boned Structure & Zari Piping',
    category: 'Couture Corsets',
    itemType: 'corset',
    type: 'traditional',
    price: 7200,
    fabric: 'Burnished Metallic Brocade Silk',
    color: 'Copper Gold & Midnight Black',
    weave: 'Curved Basque Boned Bustier with Zari Piping',
    description:
      'Bespoke hand-boned gala bustier with sweetheart contour, hammered shimmer finish, and eyelet lace-up back.',
    badge: 'Hand-Boned Silk',
    thumbnail_url: STUDIO_4,
    images: [STUDIO_4, STUDIO_2],
    in_stock: true,
    showInGrid: true,
    showInRack: true,
  },
  {
    id: 'prod-nl-008',
    code: 'NL-008',
    name: 'Sculpted Copper Bridal Bustier',
    subtitle: 'Burnished Copper Brocade & Tulip Satin Skirt',
    category: 'Couture Corsets',
    itemType: 'corset',
    type: 'traditional',
    price: 7800,
    fabric: 'Shot Brocade & Mulberry Satin',
    color: 'Molten Copper & Onyx',
    weave: 'Needlework Sculpted Bustier with Internal Boning',
    description:
      'Handcrafted bridal bustier corset with contoured neckline, internal flexible steel boning, and satin drape tailoring.',
    badge: 'Bridal Edit',
    thumbnail_url: STUDIO_2,
    images: [STUDIO_2, STUDIO_4],
    in_stock: true,
    showInGrid: true,
    showInRack: true,
  },
  {
    id: 'prod-nl-010',
    code: 'NL-010',
    name: 'Burnished Zari Sweetheart Corset',
    subtitle: 'Structured Metallic Boning & Obsidian Drape',
    category: 'Couture Corsets',
    itemType: 'corset',
    type: 'traditional',
    price: 8200,
    fabric: 'Textured Metallic Brocade',
    color: 'Copper Gold & Espresso',
    weave: 'Hand-Finished Boned Couture Corset',
    description:
      'Structured textured metallic brocade bustier with precision waist cinching and adjustable tie-back finish.',
    badge: 'Heirloom Gem',
    thumbnail_url: STUDIO_4,
    images: [STUDIO_4, STUDIO_2],
    in_stock: true,
    showInGrid: true,
    showInRack: false,
  },
  {
    id: 'prod-nl-011',
    code: 'NL-011',
    name: 'Sculpted Corset & Tulip Dhoti',
    subtitle: 'Copper Brocade Bustier with Midnight Draped Skirt',
    category: 'Indo-Western Corsets',
    itemType: 'corset',
    type: 'indowestern',
    price: 14200,
    fabric: 'Metallic Brocade & Draped Mulberry Satin',
    color: 'Burnished Copper & Nocturne Black',
    weave: 'Tailored Corset with Pre-Draped Dhoti Skirt',
    description:
      'Modern runway Indo-Western ensemble uniting our copper brocade sweetheart corset with a fluid obsidian pre-draped tulip skirt.',
    badge: 'Modern Runway',
    thumbnail_url: STUDIO_2,
    images: [STUDIO_2, STUDIO_4],
    in_stock: true,
    showInGrid: true,
    showInRack: true,
  },
  {
    id: 'prod-nl-012',
    code: 'NL-012',
    name: 'Obsidian Satin & Copper Bustier',
    subtitle: 'Contemporary Structured Bustier with Draped Dhoti',
    category: 'Indo-Western Corsets',
    itemType: 'corset',
    type: 'indowestern',
    price: 15400,
    fabric: 'Heavy Matte Satin & Copper Zari Brocade',
    color: 'Midnight Noir & Molten Copper',
    weave: 'Contoured Steel-Boned Evening Ensemble',
    description:
      'Contemporary cocktail evening set pairing a structured copper bustier with an asymmetric draped midnight satin tulip wrap.',
    badge: 'Cocktail Gala',
    thumbnail_url: STUDIO_4,
    images: [STUDIO_4, STUDIO_2],
    in_stock: true,
    showInGrid: true,
    showInRack: true,
  },
  {
    id: 'prod-nl-014',
    code: 'NL-014',
    name: 'Crimson Tissue Shimmer Saree',
    subtitle: 'Scalloped Zari Border & Hammered Brass Waist Belt',
    category: 'Silk Sarees',
    itemType: 'saree',
    type: 'traditional',
    price: 24500,
    fabric: 'Triple-Ply Kanchipuram Tissue Silk',
    color: 'Burnt Crimson & Antique Brass',
    weave: 'Hand-Loomed Tissue with Scalloped Zari Trim',
    description:
      'Luminous burnt crimson tissue silk saree edged in scalloped metallic zari trim and styled with an off-shoulder drape and twin-disc brass belt.',
    badge: 'Heirloom Saree',
    thumbnail_url: STUDIO_1,
    images: [STUDIO_1, STUDIO_3],
    in_stock: true,
    showInGrid: true,
    showInRack: true,
  },
  {
    id: 'prod-nl-002',
    code: 'NL-002',
    name: 'Vermilion Off-Shoulder Tissue Saree',
    subtitle: 'Pre-Pleated Metallic Silk Drape with Zari Edging',
    category: 'Silk Sarees',
    itemType: 'saree',
    type: 'traditional',
    price: 26000,
    fabric: 'Pure Mulberry Shimmer Tissue Silk',
    color: 'Vermilion Rust & Silver-Gold Zari',
    weave: 'Pre-Pleated Off-Shoulder Tissue Weave',
    description:
      'Statement vermilion shimmer tissue saree tailored with delicate hand-beaded scallop borders and sculpted metallic waist belt.',
    badge: 'Pure Silk',
    thumbnail_url: STUDIO_3,
    images: [STUDIO_3, STUDIO_1],
    in_stock: true,
    showInGrid: true,
    showInRack: true,
  },
  {
    id: 'prod-nl-003',
    code: 'NL-003',
    name: 'Aanai Ivory Elephant Brocade',
    subtitle: 'Ceremonial Temple Brocade Drape',
    category: 'Silk Sarees',
    itemType: 'saree',
    type: 'traditional',
    price: 92000,
    fabric: 'Organza Pure Silk Blend',
    color: 'Burnt Crimson & Zari Trim',
    weave: 'Brocade Elephant Medallions',
    description:
      'Ceremonial Aanai motifs marching along sacred temple borders, accented in fine unadulterated gold thread.',
    thumbnail_url: STUDIO_1,
    images: [STUDIO_1, STUDIO_3],
    in_stock: true,
    showInGrid: false,
    showInRack: true,
  },
  {
    id: 'prod-nl-004',
    code: 'NL-004',
    name: 'Manga Butta Rani Crimson',
    subtitle: 'Paisley Handloom Tissue Silk',
    category: 'Silk Sarees',
    itemType: 'saree',
    type: 'traditional',
    price: 65000,
    fabric: 'Mulberry Silk 3-Ply',
    color: 'Deep Crimson & Antique Brass',
    weave: 'Paisley Butta Handloom Weave',
    description:
      'Generational paisley manga buttas interspersed with pure zari jaal over rich vermilion crimson silk.',
    thumbnail_url: STUDIO_3,
    images: [STUDIO_3, STUDIO_1],
    in_stock: true,
    showInGrid: false,
    showInRack: true,
  },
  {
    id: 'prod-nl-005',
    code: 'NL-005',
    name: 'Thanjavur Dhavani Ensemble',
    subtitle: 'Pleated Skirt & Embroidered Half Saree',
    category: 'Half Sarees',
    itemType: 'saree',
    type: 'traditional',
    price: 48000,
    fabric: 'Raw Silk & Chanderi Tissue',
    color: 'Crimson & Antique Zari',
    weave: 'Pleated Skirt & Embroidered Pallu',
    description:
      'South Indian heirloom half-saree ensemble pairing structured pleats with a scalloped tissue dhavani drape.',
    thumbnail_url: STUDIO_1,
    images: [STUDIO_1, STUDIO_3],
    in_stock: true,
    showInGrid: false,
    showInRack: true,
  },
  {
    id: 'prod-nl-006',
    code: 'NL-006',
    name: 'Chola Pavada Half Saree',
    subtitle: 'Temple Border Silk Half Saree',
    category: 'Half Sarees',
    itemType: 'saree',
    type: 'traditional',
    price: 52000,
    fabric: 'Pure Kanchipuram Silk',
    color: 'Vermilion Tissue & Zari',
    weave: 'Temple Border Pavada Set',
    description:
      'Vibrant contrast silk pavada half-saree inspired by Chola dynasty temple fresco hues.',
    thumbnail_url: STUDIO_3,
    images: [STUDIO_3, STUDIO_1],
    in_stock: true,
    showInGrid: false,
    showInRack: true,
  },
  {
    id: 'prod-nl-009',
    code: 'NL-009',
    name: '24K Swarnachari Gold Saree',
    subtitle: 'Heirloom Pure Zari Pallu Drape',
    category: 'Silk Sarees',
    itemType: 'saree',
    type: 'traditional',
    price: 125000,
    fabric: 'Pure Heirloom Silk',
    color: 'Crimson Gold Tissue',
    weave: 'All-Over 24-Karat Brocade Pallu',
    description:
      'Solid unsevered gold zari swarnachari weave with pure silver-gilt filament aged with an antique luster.',
    thumbnail_url: STUDIO_1,
    images: [STUDIO_1, STUDIO_3],
    in_stock: true,
    showInGrid: false,
    showInRack: true,
  },
];

export function getSeedProducts(): Product[] {
  return CATALOG_PRODUCTS.map((p, idx) => ({
    id: p.id,
    code: p.code,
    name: p.name,
    category: p.category,
    price: p.price,
    fabric: p.fabric,
    color: p.color,
    weave: p.weave,
    description: p.description,
    thumbnail_url: p.thumbnail_url,
    images: p.images,
    in_stock: p.in_stock,
    created_at: new Date(BASE_TIME - 86400000 * (CATALOG_PRODUCTS.length - idx)).toISOString(),
  }));
}

export function getRackCatalogProducts(): RackItem[] {
  return CATALOG_PRODUCTS.filter((p) => p.showInRack !== false).map((p) => ({
    id: p.id,
    code: p.code,
    name: p.name,
    category: p.category,
    price: p.price,
    imageFront: p.thumbnail_url,
    imageBack: p.images[1] || p.thumbnail_url,
    fabric: p.fabric,
    color: p.color,
    weave: p.weave,
  }));
}

export function getGridCatalogProducts(): CatalogProduct[] {
  return CATALOG_PRODUCTS.filter((p) => p.showInGrid);
}

import { LookItem, RackItem } from '../utils/sareeUtils';

export interface LookBundle {
  id: string;
  name: string;
  subtitle: string;
  colorName: string;
  modelImage: string;
  accentColor: string;
  items: LookItem[];
}

export interface MoodItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  palette: string[];
}

export interface PickSilkItem {
  id: string;
  title: string;
  colorName: string;
  bgColor: string;
  textColor: string;
  price: number;
  image: string;
  motif: string;
  zariType: string;
}

export interface ReelItem {
  id: string;
  reelNumber: string;
  title: string;
  duration: number; // in seconds
  durationFormatted: string;
  fabric: string;
  location: string;
  videoPoster: string;
  description: string;
  aspectRatio: string;
}

export interface BridalSaree {
  id: string;
  name: string;
  tag?: string;
  price: number;
  originalPrice?: number;
  fabric: string;
  palluNote: string;
  image: string;
  zariKarats: string;
  weaveHours: number;
}

import heroShowroomImg from '../assets/images/hero_saree_showroom_1794303954185.jpg';
import bridalCrimsonImg from '../assets/images/saree_bridal_crimson_1794303954929.jpg';
import peacockBlueImg from '../assets/images/saree_peacock_blue_1794303956748.jpg';
import ivoryGoldImg from '../assets/images/saree_ivory_gold_1794303957282.jpg';
import handloomPalluImg from '../assets/images/saree_handloom_pallu_1794303957990.jpg';

export const HERO_SHOWROOM_IMG = heroShowroomImg;
export const BRIDAL_CRIMSON_IMG = bridalCrimsonImg;
export const PEACOCK_BLUE_IMG = peacockBlueImg;
export const IVORY_GOLD_IMG = ivoryGoldImg;
export const HANDLOOM_PALLU_IMG = handloomPalluImg;
export const STUDIO_LOOK_1 = '/assets/images/studio_look_1.jpg';
export const STUDIO_LOOK_2 = '/assets/images/studio_look_2.jpg';
export const STUDIO_LOOK_3 = '/assets/images/studio_look_3.jpg';
export const STUDIO_LOOK_4 = '/assets/images/studio_look_4.jpg';
export const CUTOUT_LOOK_1 = '/assets/images/runway_look_1.png';
export const CUTOUT_LOOK_2 = '/assets/images/runway_look_2.png';
export const CUTOUT_LOOK_3 = '/assets/images/runway_look_3.png';
export const CUTOUT_LOOK_4 = '/assets/images/runway_look_4.png';
export const USER_HERITAGE_CARD_IMG = '/assets/aistudio/image_df34028b.png';
export const JHAROKHA_FRAME_IMG = '/assets/images/jharokha_frame_perfect.png';
export const CORSET_FRAME_IMG = '/assets/images/corset_card_frame.png';
export const CORSET_FRAME_SVG = '/assets/images/corset_card_frame.svg';
export const TRADITIONAL_TEMPLATE_IMG = '/assets/images/traditional_template_optimized.png';

export const SIX_MOODS: MoodItem[] = [
  {
    id: 'mood-wedding',
    title: 'GOLD BROCADE',
    subtitle: 'Handcrafted Zari Corset',
    image: STUDIO_LOOK_2,
    description: 'Bespoke gold metallic brocade corset with sweetheart arch neckline and structured boning.',
    palette: ['#D4AF37', '#916B27', '#FFFDF9'],
  },
  {
    id: 'mood-icons',
    title: 'WINE VELVET',
    subtitle: 'Flared Gala Silhouette',
    image: STUDIO_LOOK_1,
    description: 'Deep crimson wine tissue & zari border drape with sculpted metallic waist belt.',
    palette: ['#5C1021', '#8E1B34', '#FAF4EF'],
  },
  {
    id: 'mood-banarasi',
    title: 'EMERALD GREEN',
    subtitle: 'Indo-Western Brocade',
    image: STUDIO_LOOK_4,
    description: 'Sculpted copper brocade bustier paired with draped obsidian tulip silhouette.',
    palette: ['#12543F', '#1F8263', '#F2F8F5'],
  },
  {
    id: 'mood-temple',
    title: 'IVORY SILK',
    subtitle: 'Sculpted Architectural Cut',
    image: STUDIO_LOOK_3,
    description: 'Hand-pleated crimson tissue saree framed with scalloped zari trim.',
    palette: ['#F7F3EC', '#A89480', '#2C2723'],
  },
  {
    id: 'mood-korvai',
    title: 'OBSIDIAN SATIN',
    subtitle: 'Streetwear & Denim Pairing',
    image: STUDIO_LOOK_2,
    description: 'Obsidian satin draped wrap tailored with copper zari bustier top.',
    palette: ['#1A1715', '#453E39', '#5A7D9A'],
  },
  {
    id: 'mood-zari',
    title: 'SAPPHIRE GOLD',
    subtitle: 'Regal Zari Boning',
    image: STUDIO_LOOK_4,
    description: 'High-octane metallic brocade bustier with structured boning and twilight drape.',
    palette: ['#153A7A', '#D4AF37', '#0E1F42'],
  },
];

export const LOOKS_DATA: LookBundle[] = [
  {
    id: 'look-1',
    name: 'Crimson Tissue Shimmer',
    subtitle: 'Temple Ceremonial Drape',
    colorName: 'Burnt Crimson & Antique Brass',
    modelImage: STUDIO_LOOK_1,
    accentColor: '#9E2A1A',
    items: [
      { id: 'l1-saree', name: 'Scalloped Zari Crimson Tissue Saree', category: 'saree', price: 24500, image: STUDIO_LOOK_1 },
      { id: 'l1-blouse', name: 'Off-Shoulder Tissue Drape Blouse', category: 'blouse', price: 6500, image: STUDIO_LOOK_1 },
      { id: 'l1-choker', name: 'Tassel Drop Temple Earrings', category: 'choker', price: 3900, image: STUDIO_LOOK_1 },
      { id: 'l1-ottiyanam', name: 'Hammered Twin-Disc Brass Belt', category: 'ottiyanam', price: 4800, image: STUDIO_LOOK_1 },
    ],
  },
  {
    id: 'look-2',
    name: 'Copper Brocade & Obsidian',
    subtitle: 'Indo-Western Couture',
    colorName: 'Molten Copper & Nocturne Black',
    modelImage: STUDIO_LOOK_2,
    accentColor: '#B86B26',
    items: [
      { id: 'l2-blouse', name: 'Copper Brocade Sweetheart Corset', category: 'blouse', price: 6499, image: STUDIO_LOOK_2 },
      { id: 'l2-saree', name: 'Obsidian Draped Tulip Skirt', category: 'saree', price: 14800, image: STUDIO_LOOK_2 },
      { id: 'l2-bangles', name: 'Hammered Gold Cuff & Chandelier Drops', category: 'bangles', price: 4200, image: STUDIO_LOOK_2 },
    ],
  },
  {
    id: 'look-3',
    name: 'Vermilion Temple Edits',
    subtitle: 'Sacred Evening Drape',
    colorName: 'Vermilion Silk & Silver-Gold Zari',
    modelImage: STUDIO_LOOK_3,
    accentColor: '#781028',
    items: [
      { id: 'l3-saree', name: 'Vermilion Shimmer Tissue Saree', category: 'saree', price: 26000, image: STUDIO_LOOK_3 },
      { id: 'l3-ottiyanam', name: 'Sculpted Brass Twin-Disc Belt', category: 'ottiyanam', price: 5200, image: STUDIO_LOOK_3 },
      { id: 'l3-jhumkas', name: 'Kemp & Gold Tassel Earrings', category: 'jhumkas', price: 3800, image: STUDIO_LOOK_3 },
    ],
  },
  {
    id: 'look-4',
    name: 'Hammered Copper Bustier',
    subtitle: 'Cocktail Atelier Silhouette',
    colorName: 'Burnished Copper & Onyx Satin',
    modelImage: STUDIO_LOOK_4,
    accentColor: '#C47D3A',
    items: [
      { id: 'l4-blouse', name: 'Hammered Copper Zari Bustier', category: 'blouse', price: 7200, image: STUDIO_LOOK_4 },
      { id: 'l4-saree', name: 'Midnight Satin Tulip Dhoti Wrap', category: 'saree', price: 15400, image: STUDIO_LOOK_4 },
      { id: 'l4-bangles', name: 'Filigree Cuff & Gold Kolhapuris', category: 'bangles', price: 4500, image: STUDIO_LOOK_4 },
    ],
  },
  {
    id: 'look-5',
    name: 'Scalloped Zari Drape',
    subtitle: 'Nadaswaram Evening Soiree',
    colorName: 'Rust Vermilion & Copper Zari',
    modelImage: STUDIO_LOOK_1,
    accentColor: '#9E1A50',
    items: [
      { id: 'l5-saree', name: 'Rust Tissue Kanchi Silk Saree', category: 'saree', price: 24500, image: STUDIO_LOOK_1 },
      { id: 'l5-ottiyanam', name: 'Burnished Brass Sculpted Belt', category: 'ottiyanam', price: 4800, image: STUDIO_LOOK_1 },
    ],
  },
  {
    id: 'look-6',
    name: 'Sweetheart Boned Silhouette',
    subtitle: 'Twilight Reception Edit',
    colorName: 'Metallic Copper & Deep Onyx',
    modelImage: STUDIO_LOOK_2,
    accentColor: '#175E43',
    items: [
      { id: 'l6-blouse', name: '12-Point Boned Copper Corset', category: 'blouse', price: 6800, image: STUDIO_LOOK_2 },
      { id: 'l6-saree', name: 'Pleated Midnight Satin Drape', category: 'saree', price: 14800, image: STUDIO_LOOK_2 },
    ],
  },
  {
    id: 'look-7',
    name: 'Vermilion Tissue Heirloom',
    subtitle: 'Vow Ceremony Drape',
    colorName: 'Shimmer Rust & Antique Gold',
    modelImage: STUDIO_LOOK_3,
    accentColor: '#C4A86A',
    items: [
      { id: 'l7-saree', name: 'Off-Shoulder Tissue Silk Saree', category: 'saree', price: 26000, image: STUDIO_LOOK_3 },
      { id: 'l7-ottiyanam', name: 'Twin-Disc Hammered Brass Belt', category: 'ottiyanam', price: 5200, image: STUDIO_LOOK_3 },
    ],
  },
  {
    id: 'look-8',
    name: 'Obsidian Dhoti Couture',
    subtitle: 'Royal Reception Grandeur',
    colorName: 'Basalt Black & Burnished Copper',
    modelImage: STUDIO_LOOK_4,
    accentColor: '#2D2825',
    items: [
      { id: 'l8-blouse', name: 'Textured Metallic Brocade Bustier', category: 'blouse', price: 7200, image: STUDIO_LOOK_4 },
      { id: 'l8-saree', name: 'Pre-Draped Obsidian Tulip Skirt', category: 'saree', price: 15400, image: STUDIO_LOOK_4 },
    ],
  },
];

export const PICK_SILKS: PickSilkItem[] = [
  {
    id: 'silk-1',
    title: 'PALACE CHECK',
    colorName: 'Deep Vermilion & Gold Check',
    bgColor: '#7A1426',
    textColor: '#FFF7F0',
    price: 74500,
    image: BRIDAL_CRIMSON_IMG,
    motif: 'Koorai Traditional Checks',
    zariType: 'Pure Silver 24K Gold Zari',
  },
  {
    id: 'silk-2',
    title: 'BENGAL GARDEN',
    colorName: 'Emerald Silk & Botanical Jaal',
    bgColor: '#134E39',
    textColor: '#F5FFF9',
    price: 88000,
    image: PEACOCK_BLUE_IMG,
    motif: 'Flora & Fauna Shikargarh',
    zariType: 'Antique Matte Gold Brocade',
  },
  {
    id: 'silk-3',
    title: 'KANCHI RANI',
    colorName: 'Rani Pink & Peacock Border',
    bgColor: '#961B48',
    textColor: '#FFF2F7',
    price: 82000,
    image: BRIDAL_CRIMSON_IMG,
    motif: 'Double Korvai Temple Spire',
    zariType: 'Tested 24K Mudra Zari',
  },
  {
    id: 'silk-4',
    title: 'GOPURAM CREST',
    colorName: 'Sunlit Mustard & Maroon',
    bgColor: '#B87A18',
    textColor: '#FFFDF0',
    price: 69000,
    image: HANDLOOM_PALLU_IMG,
    motif: 'Temple Shikhar Arch Motif',
    zariType: '24K Real Gold Zari',
  },
  {
    id: 'silk-5',
    title: 'LOTUS PETAL',
    colorName: 'Ivory Sheen & Gold Pallu',
    bgColor: '#E6D9C8',
    textColor: '#2A1F18',
    price: 91500,
    image: IVORY_GOLD_IMG,
    motif: 'Padma Lotus Bloom Borders',
    zariType: 'Pure Antique Zari Thread',
  },
  {
    id: 'silk-6',
    title: 'PEACOCK COBALT',
    colorName: 'Nilambari Cyan & Indigo',
    bgColor: '#0C4B64',
    textColor: '#F0F9FF',
    price: 86000,
    image: PEACOCK_BLUE_IMG,
    motif: 'Mayilkann Eye Weave',
    zariType: '3-Ply Silk Warp with Gold Zari',
  },
];

export const RACK_PRODUCTS: RackItem[] = [
  {
    id: 'rack-1',
    code: 'NL-001',
    name: 'Rudraksha Korvai Kanchipuram',
    category: 'Silk Sarees',
    price: 78000,
    imageFront: STUDIO_LOOK_1,
    imageBack: STUDIO_LOOK_3,
    fabric: 'Pure Mulberry Silk',
    color: 'Crimson Tissue & Brass',
    weave: 'Interlocked Pit Loom Korvai',
  },
  {
    id: 'rack-2',
    code: 'NL-002',
    name: 'Mayilkann Peacock Jacquard',
    category: 'Silk Sarees',
    price: 84500,
    imageFront: STUDIO_LOOK_3,
    imageBack: STUDIO_LOOK_1,
    fabric: 'Double Warp Heavy Silk',
    color: 'Vermilion & Silver-Gold Zari',
    weave: 'Mayil Eye Motif Jacquard',
  },
  {
    id: 'rack-3',
    code: 'NL-003',
    name: 'Aanai Ivory Elephant Brocade',
    category: 'Silk Sarees',
    price: 92000,
    imageFront: STUDIO_LOOK_1,
    imageBack: STUDIO_LOOK_3,
    fabric: 'Organza Pure Silk Blend',
    color: 'Burnt Crimson & Zari Trim',
    weave: 'Brocade Elephant Medallions',
  },
  {
    id: 'rack-4',
    code: 'NL-004',
    name: 'Manga Butta Rani Crimson',
    category: 'Silk Sarees',
    price: 65000,
    imageFront: STUDIO_LOOK_3,
    imageBack: STUDIO_LOOK_1,
    fabric: 'Mulberry Silk 3-Ply',
    color: 'Deep Crimson & Antique Brass',
    weave: 'Paisley Butta Handloom Weave',
  },
  {
    id: 'rack-5',
    code: 'NL-005',
    name: 'Thanjavur Dhavani Ensemble',
    category: 'Half Sarees',
    price: 48000,
    imageFront: STUDIO_LOOK_1,
    imageBack: STUDIO_LOOK_3,
    fabric: 'Raw Silk & Chanderi Tissue',
    color: 'Crimson & Antique Zari',
    weave: 'Pleated Skirt & Embroidered Pallu',
  },
  {
    id: 'rack-6',
    code: 'NL-006',
    name: 'Chola Pavada Half Saree',
    category: 'Half Sarees',
    price: 52000,
    imageFront: STUDIO_LOOK_3,
    imageBack: STUDIO_LOOK_1,
    fabric: 'Pure Kanchipuram Silk',
    color: 'Vermilion Tissue & Zari',
    weave: 'Temple Border Pavada Set',
  },
  {
    id: 'rack-7',
    code: 'NL-007',
    name: 'Copper Brocade Sweetheart Corset',
    category: 'Corsets',
    price: 6499,
    imageFront: STUDIO_LOOK_2,
    imageBack: STUDIO_LOOK_4,
    fabric: 'Heavy Brocade Silk with 12-Point Boning',
    color: 'Molten Copper & Obsidian',
    weave: 'Hand-Boned Corset with Zari Piping',
  },
  {
    id: 'rack-8',
    code: 'NL-008',
    name: 'Hammered Copper Gala Corset',
    category: 'Corsets',
    price: 7200,
    imageFront: STUDIO_LOOK_4,
    imageBack: STUDIO_LOOK_2,
    fabric: 'Burnished Metallic Brocade',
    color: 'Copper Gold & Midnight Black',
    weave: 'Curved Basque Boned Waistline',
  },
  {
    id: 'rack-9',
    code: 'NL-009',
    name: '24K Swarnachari Gold Saree',
    category: 'Silk Sarees',
    price: 125000,
    imageFront: STUDIO_LOOK_1,
    imageBack: STUDIO_LOOK_3,
    fabric: 'Pure Heirloom Silk',
    color: 'Crimson Gold Tissue',
    weave: 'All-Over 24-Karat Brocade Pallu',
  },
  {
    id: 'rack-10',
    code: 'NL-011',
    name: 'Sculpted Copper Satin Corset',
    category: 'Corsets',
    price: 7800,
    imageFront: STUDIO_LOOK_2,
    imageBack: STUDIO_LOOK_4,
    fabric: 'Pure Textured Brocade Satin',
    color: 'Burnished Copper & Onyx',
    weave: 'Architectural Sculpted Boning',
  },
  {
    id: 'rack-11',
    code: 'NL-012',
    name: 'Obsidian Dhoti Bustier Set',
    category: 'Corsets',
    price: 11200,
    imageFront: STUDIO_LOOK_4,
    imageBack: STUDIO_LOOK_2,
    fabric: 'Metallic Brocade & Draped Satin',
    color: 'Copper Gold & Nocturne',
    weave: 'Brocade Bustier with Draped Tulip Skirt',
  },
];

export const MUSE_REELS: ReelItem[] = [
  {
    id: 'reel-1',
    reelNumber: '01/05',
    title: 'Corridors of Devotion',
    duration: 38,
    durationFormatted: '0:38',
    fabric: 'Crimson Tissue Kanchi Silk',
    location: 'Madurai Meenakshi Amman Temple',
    videoPoster: STUDIO_LOOK_1,
    description: 'Walking beneath carved monolithic stone pillars as evening brass lamps reflect off gold zari threads.',
    aspectRatio: '9:16',
  },
  {
    id: 'reel-2',
    reelNumber: '02/05',
    title: 'Molten Copper & Nocturne',
    duration: 45,
    durationFormatted: '0:45',
    fabric: 'Copper Brocade Corset & Satin Dhoti',
    location: 'Shore Temple, Mahabalipuram',
    videoPoster: STUDIO_LOOK_2,
    description: 'Sculpted metallic brocade catching twilight coastal breezes against ancient carved granite.',
    aspectRatio: '9:16',
  },
  {
    id: 'reel-3',
    reelNumber: '03/05',
    title: 'Courtyard of Courtesans',
    duration: 52,
    durationFormatted: '0:52',
    fabric: 'Scalloped Tissue Brocade Saree',
    location: 'Chettinad Heritage Mansion',
    videoPoster: STUDIO_LOOK_3,
    description: 'Athangudi floral tiles framing the sweeping folds of hand-loomed scalloped zari silk.',
    aspectRatio: '9:16',
  },
  {
    id: 'reel-4',
    reelNumber: '04/05',
    title: 'Brihadisvara Shadows',
    duration: 34,
    durationFormatted: '0:34',
    fabric: 'Hammered Zari Bustier & Obsidian Wrap',
    location: 'Big Temple, Thanjavur',
    videoPoster: STUDIO_LOOK_4,
    description: 'Golden hour casting eternal shadows from the 216-foot vimana across sculpted silhouettes.',
    aspectRatio: '9:16',
  },
  {
    id: 'reel-5',
    reelNumber: '05/05',
    title: 'Darbar Golden Noon',
    duration: 48,
    durationFormatted: '0:48',
    fabric: '24K Vintage Tissue Brocade',
    location: 'Mysore Palace Durbar Hall',
    videoPoster: STUDIO_LOOK_1,
    description: 'Stained glass domes illuminating vermilion and gold heirloom weave fit for royalty.',
    aspectRatio: '9:16',
  },
];

export const BRIDAL_COLLECTION: BridalSaree[] = [
  {
    id: 'bridal-1',
    name: 'Crimson Tissue & Brass Belt Drape',
    tag: 'Muhurtham Special - 15% Off',
    price: 24500,
    originalPrice: 28800,
    fabric: 'Triple-ply Kanchipuram Tissue Silk',
    palluNote: 'Scalloped silver-gold zari border paired with twin-disc hammered brass waist belt.',
    image: STUDIO_LOOK_1,
    zariKarats: '24K Certified Silver-Gold Mudra',
    weaveHours: 240,
  },
  {
    id: 'bridal-2',
    name: 'Copper Brocade Corset & Tulip Dhoti',
    tag: 'Heirloom Edition',
    price: 21299,
    originalPrice: 24500,
    fabric: 'Hand-Boned Copper Brocade & Mulberry Satin',
    palluNote: 'Sweetheart boned corset bustier draped seamlessly over pleated obsidian tulip satin.',
    image: STUDIO_LOOK_2,
    zariKarats: '24K Real Gold Korvai',
    weaveHours: 195,
  },
  {
    id: 'bridal-3',
    name: 'Vermilion Shimmer Scalloped Saree',
    tag: 'Master Weaver Signature',
    price: 26000,
    originalPrice: 31000,
    fabric: 'Pure Mulberry Shimmer Tissue Silk',
    palluNote: 'Off-shoulder pre-pleated fall with metallic scallop edging and handcrafted chandelier accents.',
    image: STUDIO_LOOK_3,
    zariKarats: '24K Antique Patina Gold',
    weaveHours: 280,
  },
  {
    id: 'bridal-4',
    name: 'Burnished Copper Gala Bustier Ensemble',
    tag: 'Reception Special - 10% Off',
    price: 22600,
    originalPrice: 25200,
    fabric: 'Textured Metallic Brocade & Midnight Silk',
    palluNote: 'Sculpted corset bodice tailored for cocktail receptions with fluid draped dhoti silhouette.',
    image: STUDIO_LOOK_4,
    zariKarats: '24K Pure Gold Mudra',
    weaveHours: 210,
  },
  {
    id: 'bridal-5',
    name: 'Vaidurya Crimson Zari Heritage',
    tag: 'Limited Loom Series',
    price: 28500,
    originalPrice: 32500,
    fabric: 'Triple-ply Heavy Tissue Silk Warp',
    palluNote: 'Continuous hand-beaded scallop trim with burnished heirloom brass waist belt.',
    image: STUDIO_LOOK_1,
    zariKarats: '24K Certified Gold Thread',
    weaveHours: 310,
  },
];

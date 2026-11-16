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
    image: '/assets/images/corset_saree_styling_1794505293446.jpg',
    description: 'Bespoke gold metallic brocade corset with sweetheart arch neckline and structured boning.',
    palette: ['#D4AF37', '#916B27', '#FFFDF9'],
  },
  {
    id: 'mood-icons',
    title: 'WINE VELVET',
    subtitle: 'Flared Gala Silhouette',
    image: '/assets/images/corset_lehenga_fusion_1794505294083.jpg',
    description: 'Deep crimson wine velvet corset with delicate zardozi embroidery and curved Basque waist.',
    palette: ['#5C1021', '#8E1B34', '#FAF4EF'],
  },
  {
    id: 'mood-banarasi',
    title: 'EMERALD GREEN',
    subtitle: 'Indo-Western Brocade',
    image: '/assets/images/corset_dhoti_cape_1794505295608.jpg',
    description: 'Royal emerald green corset top paired with fluid draped silhouettes and gossamer cape.',
    palette: ['#12543F', '#1F8263', '#F2F8F5'],
  },
  {
    id: 'mood-temple',
    title: 'IVORY SILK',
    subtitle: 'Sculpted Architectural Cut',
    image: '/assets/images/corset_trouser_blazer_1794505295649.jpg',
    description: 'Pure ivory shot-silk boned bustier designed for modern power tailoring and palazzo trousers.',
    palette: ['#F7F3EC', '#A89480', '#2C2723'],
  },
  {
    id: 'mood-korvai',
    title: 'OBSIDIAN SATIN',
    subtitle: 'Streetwear & Denim Pairing',
    image: '/assets/images/corset_jeans_chic_1794505832516.jpg',
    description: 'Luxury obsidian black satin corset tailored for effortless street glam and wide-leg denim.',
    palette: ['#1A1715', '#453E39', '#5A7D9A'],
  },
  {
    id: 'mood-zari',
    title: 'SAPPHIRE GOLD',
    subtitle: 'Regal Zari Boning',
    image: '/assets/images/corset_lehenga_gold_1794505833160.jpg',
    description: 'High-octane royal blue and metallic gold brocade bustier with certified heirloom zardozi.',
    palette: ['#153A7A', '#D4AF37', '#0E1F42'],
  },
];

export const LOOKS_DATA: LookBundle[] = [
  {
    id: 'look-1',
    name: 'Ivory Elephant',
    subtitle: 'Temple Ceremonial Drape',
    colorName: 'Aanai Ivory & 24K Zari',
    modelImage: IVORY_GOLD_IMG,
    accentColor: '#D4AF37',
    items: [
      { id: 'l1-saree', name: 'Aanai Motifs Ivory Kanchipuram Saree', category: 'saree', price: 82000, image: IVORY_GOLD_IMG },
      { id: 'l1-blouse', name: 'Hand-Embroidered Raw Silk Blouse', category: 'blouse', price: 12500, image: IVORY_GOLD_IMG },
      { id: 'l1-choker', name: 'Kemp Stone Temple Heritage Choker', category: 'choker', price: 26000, image: IVORY_GOLD_IMG },
      { id: 'l1-jhumkas', name: 'Nakshi Peacock Tiered Jhumkas', category: 'jhumkas', price: 14500, image: IVORY_GOLD_IMG },
      { id: 'l1-ottiyanam', name: 'Gajalakshmi Antique Ottiyanam (Waistbelt)', category: 'ottiyanam', price: 34000, image: IVORY_GOLD_IMG },
      { id: 'l1-bangles', name: 'Set of 4 Pachisi Temple Bangles', category: 'bangles', price: 18000, image: IVORY_GOLD_IMG },
    ],
  },
  {
    id: 'look-2',
    name: 'Peacock Mayilkann',
    subtitle: 'Meenakshi Durbar Drape',
    colorName: 'Nilambari Peacock Blue',
    modelImage: PEACOCK_BLUE_IMG,
    accentColor: '#00728F',
    items: [
      { id: 'l2-saree', name: 'Mayilkann Korvai Silk Saree', category: 'saree', price: 89000, image: PEACOCK_BLUE_IMG },
      { id: 'l2-blouse', name: 'Emerald Velvet Zardozi Blouse', category: 'blouse', price: 14000, image: PEACOCK_BLUE_IMG },
      { id: 'l2-choker', name: 'Navaratnam Heritage Hasli Choker', category: 'choker', price: 28500, image: PEACOCK_BLUE_IMG },
      { id: 'l2-jhumkas', name: 'Emerald Drop Chandbali Jhumkas', category: 'jhumkas', price: 16000, image: PEACOCK_BLUE_IMG },
      { id: 'l2-ottiyanam', name: 'Mayil Antique Gold Ottiyanam', category: 'ottiyanam', price: 38000, image: PEACOCK_BLUE_IMG },
      { id: 'l2-bangles', name: 'Filigree Green Enamel Kadas (Pair)', category: 'bangles', price: 19500, image: PEACOCK_BLUE_IMG },
    ],
  },
  {
    id: 'look-3',
    name: 'Muhurtham Crimson',
    subtitle: 'Sacred Mandap Drape',
    colorName: 'Kumkum Crimson & Royal Gold',
    modelImage: BRIDAL_CRIMSON_IMG,
    accentColor: '#781028',
    items: [
      { id: 'l3-saree', name: 'Royal Korvai Muhurtham Kanchipuram Saree', category: 'saree', price: 115000, image: BRIDAL_CRIMSON_IMG },
      { id: 'l3-blouse', name: 'Cutwork Zari Magam Blouse', category: 'blouse', price: 16500, image: BRIDAL_CRIMSON_IMG },
      { id: 'l3-choker', name: 'Polki Temple Kundan Collar', category: 'choker', price: 35000, image: BRIDAL_CRIMSON_IMG },
      { id: 'l3-jhumkas', name: 'Gopuram Spire Bell Jhumkas', category: 'jhumkas', price: 18500, image: BRIDAL_CRIMSON_IMG },
      { id: 'l3-ottiyanam', name: 'Royal Mandapam Carved Ottiyanam', category: 'ottiyanam', price: 42000, image: BRIDAL_CRIMSON_IMG },
      { id: 'l3-bangles', name: 'Heritage Solid Gold Kada Bangles', category: 'bangles', price: 22000, image: BRIDAL_CRIMSON_IMG },
    ],
  },
  {
    id: 'look-4',
    name: 'Golden Pitambari',
    subtitle: 'Sunlit Temple Morning',
    colorName: 'Haldi Mustard & Maroon Border',
    modelImage: HANDLOOM_PALLU_IMG,
    accentColor: '#D99B26',
    items: [
      { id: 'l4-saree', name: 'Pitambari Gold Korvai Saree', category: 'saree', price: 76000, image: HANDLOOM_PALLU_IMG },
      { id: 'l4-blouse', name: 'Maroon Brocade Sleeve Blouse', category: 'blouse', price: 11000, image: HANDLOOM_PALLU_IMG },
      { id: 'l4-choker', name: 'Antique Lakshmi Coin Kasu Choker', category: 'choker', price: 24000, image: HANDLOOM_PALLU_IMG },
      { id: 'l4-jhumkas', name: 'Mango Motif Hanging Jhumkas', category: 'jhumkas', price: 13500, image: HANDLOOM_PALLU_IMG },
      { id: 'l4-ottiyanam', name: 'Sunburst Temple Waist Ottiyanam', category: 'ottiyanam', price: 32000, image: HANDLOOM_PALLU_IMG },
      { id: 'l4-bangles', name: 'Chased Floral Gold Valayal (Pair)', category: 'bangles', price: 17000, image: HANDLOOM_PALLU_IMG },
    ],
  },
  {
    id: 'look-5',
    name: 'Rani Lotus Bloom',
    subtitle: 'Nadaswaram Evening Soiree',
    colorName: 'Rani Magenta & Copper Zari',
    modelImage: BRIDAL_CRIMSON_IMG,
    accentColor: '#9E1A50',
    items: [
      { id: 'l5-saree', name: 'Padma Lotus Petal Kanchi Silk Saree', category: 'saree', price: 94000, image: BRIDAL_CRIMSON_IMG },
      { id: 'l5-blouse', name: 'Lotus Jaal Hand-Embroidered Blouse', category: 'blouse', price: 15000, image: BRIDAL_CRIMSON_IMG },
      { id: 'l5-choker', name: 'Ruby Kemp Festoon Choker', category: 'choker', price: 31000, image: BRIDAL_CRIMSON_IMG },
      { id: 'l5-jhumkas', name: 'Double Dome Lotus Jhumkas', category: 'jhumkas', price: 16500, image: BRIDAL_CRIMSON_IMG },
      { id: 'l5-ottiyanam', name: 'Carved Floral Swag Ottiyanam', category: 'ottiyanam', price: 36000, image: BRIDAL_CRIMSON_IMG },
      { id: 'l5-bangles', name: 'Ruby Enamel Choodiyan Set', category: 'bangles', price: 19000, image: BRIDAL_CRIMSON_IMG },
    ],
  },
  {
    id: 'look-6',
    name: 'Emerald Vanam',
    subtitle: 'Sacred Grove Ceremony',
    colorName: 'Deep Forest Parrot Green',
    modelImage: PEACOCK_BLUE_IMG,
    accentColor: '#175E43',
    items: [
      { id: 'l6-saree', name: 'Vana Singaram Forest Motif Saree', category: 'saree', price: 105000, image: PEACOCK_BLUE_IMG },
      { id: 'l6-blouse', name: 'Pure Mulberry Silk Contrast Blouse', category: 'blouse', price: 13000, image: PEACOCK_BLUE_IMG },
      { id: 'l6-choker', name: 'Emerald Cabochon Choker', category: 'choker', price: 33000, image: PEACOCK_BLUE_IMG },
      { id: 'l6-jhumkas', name: 'Parrot Perch Jhumkas', category: 'jhumkas', price: 15000, image: PEACOCK_BLUE_IMG },
      { id: 'l6-ottiyanam', name: 'Vana Peacock Ottiyanam', category: 'ottiyanam', price: 39000, image: PEACOCK_BLUE_IMG },
      { id: 'l6-bangles', name: 'Emerald Bezel Bangles', category: 'bangles', price: 21000, image: PEACOCK_BLUE_IMG },
    ],
  },
  {
    id: 'look-7',
    name: 'Champagne Muga',
    subtitle: 'Vow Ceremony Drape',
    colorName: 'Heirloom Muga & Silver Zari',
    modelImage: IVORY_GOLD_IMG,
    accentColor: '#C4A86A',
    items: [
      { id: 'l7-saree', name: 'Silver-Gilt Muga Kanchipuram Saree', category: 'saree', price: 88000, image: IVORY_GOLD_IMG },
      { id: 'l7-blouse', name: 'Tissue Silk Tailored Blouse', category: 'blouse', price: 12000, image: IVORY_GOLD_IMG },
      { id: 'l7-choker', name: 'Basra Pearl & Uncut Diamond Choker', category: 'choker', price: 37000, image: IVORY_GOLD_IMG },
      { id: 'l7-jhumkas', name: 'Pearl Drop Chandbali Earrings', category: 'jhumkas', price: 17500, image: IVORY_GOLD_IMG },
      { id: 'l7-ottiyanam', name: 'Slender Pearl Studded Ottiyanam', category: 'ottiyanam', price: 35000, image: IVORY_GOLD_IMG },
      { id: 'l7-bangles', name: 'Fluted Gold Pearl Bangles (Set)', category: 'bangles', price: 20000, image: IVORY_GOLD_IMG },
    ],
  },
  {
    id: 'look-8',
    name: 'Obsidian Brocade',
    subtitle: 'Royal Reception Grandeur',
    colorName: 'Basalt Black & Antique Zari',
    modelImage: HANDLOOM_PALLU_IMG,
    accentColor: '#2D2825',
    items: [
      { id: 'l8-saree', name: 'Shikargarh Obsidian Silk Saree', category: 'saree', price: 128000, image: HANDLOOM_PALLU_IMG },
      { id: 'l8-blouse', name: 'High-Neck Antique Brocade Blouse', category: 'blouse', price: 17500, image: HANDLOOM_PALLU_IMG },
      { id: 'l8-choker', name: 'Antique Jadau Maharani Choker', category: 'choker', price: 42000, image: HANDLOOM_PALLU_IMG },
      { id: 'l8-jhumkas', name: 'Cascade Kundan Jhumkas', category: 'jhumkas', price: 21000, image: HANDLOOM_PALLU_IMG },
      { id: 'l8-ottiyanam', name: 'Heavy Royal Carved Ottiyanam', category: 'ottiyanam', price: 46000, image: HANDLOOM_PALLU_IMG },
      { id: 'l8-bangles', name: 'Gajmukh Heavy Royal Kadas', category: 'bangles', price: 26000, image: HANDLOOM_PALLU_IMG },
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
    imageFront: BRIDAL_CRIMSON_IMG,
    imageBack: HANDLOOM_PALLU_IMG,
    fabric: 'Pure Mulberry Silk',
    color: 'Temple Crimson & Gold',
    weave: 'Interlocked Pit Loom Korvai',
  },
  {
    id: 'rack-2',
    code: 'NL-002',
    name: 'Mayilkann Peacock Jacquard',
    category: 'Silk Sarees',
    price: 84500,
    imageFront: PEACOCK_BLUE_IMG,
    imageBack: PEACOCK_BLUE_IMG,
    fabric: 'Double Warp Heavy Silk',
    color: 'Peacock Blue & Emerald',
    weave: 'Mayil Eye Motif Jacquard',
  },
  {
    id: 'rack-3',
    code: 'NL-003',
    name: 'Aanai Ivory Elephant Brocade',
    category: 'Silk Sarees',
    price: 92000,
    imageFront: IVORY_GOLD_IMG,
    imageBack: IVORY_GOLD_IMG,
    fabric: 'Organza Pure Silk Blend',
    color: 'Alabaster Ivory & Champagne Zari',
    weave: 'Brocade Elephant Medallions',
  },
  {
    id: 'rack-4',
    code: 'NL-004',
    name: 'Manga Butta Rani Crimson',
    category: 'Silk Sarees',
    price: 65000,
    imageFront: BRIDAL_CRIMSON_IMG,
    imageBack: BRIDAL_CRIMSON_IMG,
    fabric: 'Mulberry Silk 3-Ply',
    color: 'Deep Rani Pink & Antique Gold',
    weave: 'Paisley Butta Handloom Weave',
  },
  {
    id: 'rack-5',
    code: 'NL-005',
    name: 'Thanjavur Dhavani Ensemble',
    category: 'Half Sarees',
    price: 48000,
    imageFront: BRIDAL_CRIMSON_IMG,
    imageBack: HANDLOOM_PALLU_IMG,
    fabric: 'Raw Silk & Chanderi Tissue',
    color: 'Mustard Gold & Ruby Dhavani',
    weave: 'Pleated Skirt & Embroidered Pallu',
  },
  {
    id: 'rack-6',
    code: 'NL-006',
    name: 'Chola Pavada Half Saree',
    category: 'Half Sarees',
    price: 52000,
    imageFront: PEACOCK_BLUE_IMG,
    imageBack: PEACOCK_BLUE_IMG,
    fabric: 'Pure Kanchipuram Silk',
    color: 'Parrot Green & Royal Magenta',
    weave: 'Temple Border Pavada Set',
  },
  {
    id: 'rack-7',
    code: 'NL-007',
    name: 'Royal Brocade Sweetheart Corset',
    category: 'Corsets',
    price: 7800,
    imageFront: '/assets/images/corset_saree_styling_1794505293446.jpg',
    imageBack: '/assets/images/corset_saree_modern_1794505833351.jpg',
    fabric: 'Heavy Brocade Silk with 12-Point Boning',
    color: 'Gold Brocade & Crimson',
    weave: 'Hand-Boned Corset with Zari Piping',
  },
  {
    id: 'rack-8',
    code: 'NL-008',
    name: 'Flared Velvet Gala Corset',
    category: 'Corsets',
    price: 8900,
    imageFront: '/assets/images/corset_lehenga_fusion_1794505294083.jpg',
    imageBack: '/assets/images/corset_lehenga_gold_1794505833160.jpg',
    fabric: 'Deep Crimson Wine Velvet',
    color: 'Wine Red & Gold',
    weave: 'Curved Basque Boned Waistline',
  },
  {
    id: 'rack-9',
    code: 'NL-009',
    name: '24K Swarnachari Gold Saree',
    category: 'Silk Sarees',
    price: 125000,
    imageFront: IVORY_GOLD_IMG,
    imageBack: HANDLOOM_PALLU_IMG,
    fabric: 'Pure Heirloom Silk',
    color: 'Pure Gold Tissue & Champagne',
    weave: 'All-Over 24-Karat Brocade Pallu',
  },
  {
    id: 'rack-10',
    code: 'NL-011',
    name: 'Sculpted Ivory Satin Corset',
    category: 'Corsets',
    price: 9800,
    imageFront: '/assets/images/corset_trouser_blazer_1794505295649.jpg',
    imageBack: '/assets/images/corset_jeans_chic_1794505832516.jpg',
    fabric: 'Pure Alabaster Silk Satin',
    color: 'Pearl Ivory',
    weave: 'Architectural Sculpted Boning',
  },
  {
    id: 'rack-11',
    code: 'NL-012',
    name: 'Emerald Brocade Cape Bustier',
    category: 'Corsets',
    price: 11200,
    imageFront: '/assets/images/corset_dhoti_cape_1794505295608.jpg',
    imageBack: '/assets/images/corset_dhoti_cape_1794505295608.jpg',
    fabric: 'Royal Emerald Brocade',
    color: 'Emerald & Gold',
    weave: 'Brocade Bustier with Organza Cape',
  },
];

export const MUSE_REELS: ReelItem[] = [
  {
    id: 'reel-1',
    reelNumber: '01/05',
    title: 'Corridors of Devotion',
    duration: 38,
    durationFormatted: '0:38',
    fabric: 'Pure Mulberry Kanchi Silk',
    location: 'Madurai Meenakshi Amman Temple',
    videoPoster: BRIDAL_CRIMSON_IMG,
    description: 'Walking beneath carved monolithic stone pillars as evening brass lamps reflect off gold zari threads.',
    aspectRatio: '9:16',
  },
  {
    id: 'reel-2',
    reelNumber: '02/05',
    title: 'Sea Mist & Shore Stone',
    duration: 45,
    durationFormatted: '0:45',
    fabric: 'Seafoam Tissue Brocade',
    location: 'Shore Temple, Mahabalipuram',
    videoPoster: PEACOCK_BLUE_IMG,
    description: 'Ocean winds catching the translucent gossamer weave against 7th-century granite temples.',
    aspectRatio: '9:16',
  },
  {
    id: 'reel-3',
    reelNumber: '03/05',
    title: 'Courtyard of Courtesans',
    duration: 52,
    durationFormatted: '0:52',
    fabric: 'Korvai Pitambari Silk',
    location: 'Chettinad Heritage Mansion',
    videoPoster: HANDLOOM_PALLU_IMG,
    description: 'Athangudi floral tiles framing the sweeping folds of hand-loomed gold brocade.',
    aspectRatio: '9:16',
  },
  {
    id: 'reel-4',
    reelNumber: '04/05',
    title: 'Brihadisvara Shadows',
    duration: 34,
    durationFormatted: '0:34',
    fabric: 'Deep Vermilion Zari',
    location: 'Big Temple, Thanjavur',
    videoPoster: BRIDAL_CRIMSON_IMG,
    description: 'Golden hour casting eternal shadows from the 216-foot vimana across divine silk pleats.',
    aspectRatio: '9:16',
  },
  {
    id: 'reel-5',
    reelNumber: '05/05',
    title: 'Darbar Golden Noon',
    duration: 48,
    durationFormatted: '0:48',
    fabric: '24K Vintage Brocade',
    location: 'Mysore Palace Durbar Hall',
    videoPoster: IVORY_GOLD_IMG,
    description: 'Stained glass domes illuminating ivory and gold heirloom weave fit for royalty.',
    aspectRatio: '9:16',
  },
];

export const BRIDAL_COLLECTION: BridalSaree[] = [
  {
    id: 'bridal-1',
    name: 'Mangala Kalyani Royal Crimson',
    tag: 'Muhurtham Special - 15% Off',
    price: 135000,
    originalPrice: 158000,
    fabric: 'Triple-ply Kanchipuram Raw Silk',
    palluNote: 'Heavy 48-inch grand pallu featuring Gaja-Mayil motifs woven with pure certified 24-karat gold wire.',
    image: BRIDAL_CRIMSON_IMG,
    zariKarats: '24K Certified Silver-Gold Mudra',
    weaveHours: 240,
  },
  {
    id: 'bridal-2',
    name: 'Nilambari Peacock Heritage Korvai',
    tag: 'Heirloom Edition',
    price: 118000,
    originalPrice: 132000,
    fabric: 'Double-warp Kanchi Mulberry Silk',
    palluNote: 'Intricate temple spire gopuram border interlock with 6-inch solid zari border and contrast body.',
    image: PEACOCK_BLUE_IMG,
    zariKarats: '24K Real Gold Korvai',
    weaveHours: 195,
  },
  {
    id: 'bridal-3',
    name: 'Swarnalatha Ivory Lotus Mudra',
    tag: 'Master Weaver Signature',
    price: 142000,
    originalPrice: 165000,
    fabric: 'Pure Muga Mulberry Tissue Silk',
    palluNote: 'Hand-knotted korvai interlock with double-warp 3-ply mulberry silk, peacock medallion motifs and heavy gold brocade pallu.',
    image: IVORY_GOLD_IMG,
    zariKarats: '24K Antique Patina Gold',
    weaveHours: 280,
  },
  {
    id: 'bridal-4',
    name: 'Rani Shikargarh Forest Heritage',
    tag: 'Muhurtham Special - 10% Off',
    price: 126000,
    originalPrice: 140000,
    fabric: 'Pure Kanchipuram Silk with Zari Kadwa',
    palluNote: 'Traditional hunting scene with deer, parrots, and elephant buttas intricately hand-woven in gold thread.',
    image: BRIDAL_CRIMSON_IMG,
    zariKarats: '24K Pure Gold Mudra',
    weaveHours: 210,
  },
  {
    id: 'bridal-5',
    name: 'Vaidurya Emerald Royal Durbar',
    tag: 'Limited Loom Series',
    price: 152000,
    originalPrice: 175000,
    fabric: 'Triple-ply Heavy Silk Warp',
    palluNote: 'Solid unsevered gold zari pallu with rudraksha border lines and peacock feather medallions.',
    image: PEACOCK_BLUE_IMG,
    zariKarats: '24K Certified Gold Thread',
    weaveHours: 310,
  },
];

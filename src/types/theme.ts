export interface ProductTheme {
  id: string;
  name: string;
  shortLabel: string;
  tagline: string;
  primarySwatch: string;
  accentSwatch: string;
  bg: string;
  cardBg: string;
  cardBorder: string;
  cardInnerBg: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  primaryBtnBg: string;
  primaryBtnText: string;
  primaryBtnHover: string;
  accentGold: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  ratingStar: string;
  navBorder: string;
  stickyBarBg: string;
  isDark?: boolean;
}

export const PRODUCT_THEMES: Record<string, ProductTheme> = {
  western: {
    id: 'western',
    name: 'Pastel Blush & Lavender',
    shortLabel: 'Pastel Rose & Lilac',
    tagline: 'Soft Pastel Couture & Sculpted Western Tailoring',
    primarySwatch: '#a9647d',
    accentSwatch: '#c4a6d0',
    bg: '#faf5f8',
    cardBg: '#ffffff',
    cardBorder: '#eadbe5',
    cardInnerBg: '#f4eaf1',
    textPrimary: '#352331',
    textSecondary: '#654d5f',
    textMuted: '#8f7989',
    primaryBtnBg: '#a9647d',
    primaryBtnText: '#ffffff',
    primaryBtnHover: '#94536b',
    accentGold: '#956892',
    badgeBg: '#f5e4ed',
    badgeText: '#854a63',
    badgeBorder: '#e5cad9',
    ratingStar: '#d89b6e',
    navBorder: '#eadbe5',
    stickyBarBg: 'rgba(255, 251, 253, 0.96)',
    isDark: false,
  },
  sandstone: {
    id: 'sandstone',
    name: 'Palace Sandstone',
    shortLabel: 'Sandstone & Walnut',
    tagline: 'Warm Jharokha Linen & Carved Walnut',
    primarySwatch: '#5c3e21',
    accentSwatch: '#c59747',
    bg: '#f3ece1',
    cardBg: '#faf5ec',
    cardBorder: '#dfd4c3',
    cardInnerBg: '#f0e6d6',
    textPrimary: '#2c1c12',
    textSecondary: '#5a4638',
    textMuted: '#857060',
    primaryBtnBg: '#5c3e21',
    primaryBtnText: '#fffdf9',
    primaryBtnHover: '#442c16',
    accentGold: '#c59747',
    badgeBg: '#eae1d2',
    badgeText: '#5c3e21',
    badgeBorder: '#d5c4af',
    ratingStar: '#c59747',
    navBorder: '#d9ccbd',
    stickyBarBg: 'rgba(250, 245, 236, 0.96)',
    isDark: false,
  },
  obsidian: {
    id: 'obsidian',
    name: 'Obsidian Noir',
    shortLabel: 'Obsidian & 24K Gold',
    tagline: 'Haute Couture Dark Vault & Antique Zari',
    primarySwatch: '#181412',
    accentSwatch: '#d4af37',
    bg: '#141110',
    cardBg: '#1e1a17',
    cardBorder: '#38302a',
    cardInnerBg: '#27221e',
    textPrimary: '#f7f2ea',
    textSecondary: '#cbbdae',
    textMuted: '#968779',
    primaryBtnBg: '#d4af37',
    primaryBtnText: '#17120a',
    primaryBtnHover: '#e6c352',
    accentGold: '#e8c872',
    badgeBg: '#2c2520',
    badgeText: '#d4af37',
    badgeBorder: '#4a3d33',
    ratingStar: '#d4af37',
    navBorder: '#312923',
    stickyBarBg: 'rgba(30, 26, 23, 0.96)',
    isDark: true,
  },
  emerald: {
    id: 'emerald',
    name: 'Royal Emerald',
    shortLabel: 'Emerald & Brass',
    tagline: 'Temple Silk Grove & Antique Brass',
    primarySwatch: '#134e39',
    accentSwatch: '#c5a059',
    bg: '#edf4f0',
    cardBg: '#f7faf8',
    cardBorder: '#ccded4',
    cardInnerBg: '#e4efe7',
    textPrimary: '#112920',
    textSecondary: '#3d594f',
    textMuted: '#6d857c',
    primaryBtnBg: '#134e39',
    primaryBtnText: '#ffffff',
    primaryBtnHover: '#0b3727',
    accentGold: '#c5a059',
    badgeBg: '#d8eae1',
    badgeText: '#134e39',
    badgeBorder: '#bed5cb',
    ratingStar: '#c5a059',
    navBorder: '#cdddd5',
    stickyBarBg: 'rgba(247, 250, 248, 0.96)',
    isDark: false,
  },
  crimson: {
    id: 'crimson',
    name: 'Imperial Crimson',
    shortLabel: 'Crimson & Zari',
    tagline: 'Muhurtham Vermilion & Pure Zari',
    primarySwatch: '#781028',
    accentSwatch: '#d4af37',
    bg: '#faf4ee',
    cardBg: '#fffbf7',
    cardBorder: '#ebdcca',
    cardInnerBg: '#f6ece1',
    textPrimary: '#221116',
    textSecondary: '#634b52',
    textMuted: '#8c737a',
    primaryBtnBg: '#781028',
    primaryBtnText: '#ffffff',
    primaryBtnHover: '#911633',
    accentGold: '#d4af37',
    badgeBg: '#f5e8e3',
    badgeText: '#781028',
    badgeBorder: '#e6ccbf',
    ratingStar: '#d4af37',
    navBorder: '#ebdcca',
    stickyBarBg: 'rgba(255, 251, 247, 0.96)',
    isDark: false,
  },
};

export const DEFAULT_PRODUCT_THEME = PRODUCT_THEMES.sandstone;

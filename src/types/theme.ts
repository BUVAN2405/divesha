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
    name: 'Pastel Blush & Plum',
    shortLabel: 'Pastel Rose & Lilac',
    tagline: 'Soft Pastel Couture & Sculpted Corsetry Tailoring',
    primarySwatch: '#7c3f58',
    accentSwatch: '#825f1d',
    bg: '#faf5f8',
    cardBg: '#ffffff',
    cardBorder: '#eadbe5',
    cardInnerBg: '#f4eaf1',
    textPrimary: '#352331',
    textSecondary: '#5e4356',
    textMuted: '#6a4e61',
    primaryBtnBg: '#7c3f58',
    primaryBtnText: '#ffffff',
    primaryBtnHover: '#663147',
    accentGold: '#825f1d',
    badgeBg: '#f5e4ed',
    badgeText: '#7c3f58',
    badgeBorder: '#e5cad9',
    ratingStar: '#c59747',
    navBorder: '#eadbe5',
    stickyBarBg: 'rgba(255, 251, 253, 0.96)',
    isDark: false,
  },
  sandstone: {
    id: 'sandstone',
    name: 'Palace Sandstone',
    shortLabel: 'Sandstone & Walnut',
    tagline: 'Warm Heritage Linen & Carved Walnut',
    primarySwatch: '#5c3e21',
    accentSwatch: '#825f1d',
    bg: '#f3ece1',
    cardBg: '#faf5ec',
    cardBorder: '#dfd4c3',
    cardInnerBg: '#efe6d6',
    textPrimary: '#2c1c12',
    textSecondary: '#5a4638',
    textMuted: '#575049',
    primaryBtnBg: '#5c3e21',
    primaryBtnText: '#fffdf9',
    primaryBtnHover: '#442c16',
    accentGold: '#825f1d',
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
    textMuted: '#a69889',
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
  crimson: {
    id: 'crimson',
    name: 'Imperial Crimson',
    shortLabel: 'Crimson & Zari',
    tagline: 'Muhurtham Vermilion & Pure Zari',
    primarySwatch: '#781028',
    accentSwatch: '#c59747',
    bg: '#faf4ee',
    cardBg: '#fffbf7',
    cardBorder: '#ebdcca',
    cardInnerBg: '#f6ece1',
    textPrimary: '#221116',
    textSecondary: '#5c4149',
    textMuted: '#6b4e57',
    primaryBtnBg: '#781028',
    primaryBtnText: '#ffffff',
    primaryBtnHover: '#911633',
    accentGold: '#825f1d',
    badgeBg: '#f5e8e3',
    badgeText: '#781028',
    badgeBorder: '#e6ccbf',
    ratingStar: '#c59747',
    navBorder: '#ebdcca',
    stickyBarBg: 'rgba(255, 251, 247, 0.96)',
    isDark: false,
  },
};

export const DEFAULT_PRODUCT_THEME = PRODUCT_THEMES.sandstone;

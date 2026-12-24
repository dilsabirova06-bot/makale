import type { Article, ChapterId } from '../types/book';

export type Page1Variant =
  | 'broadsheet-plate'
  | 'split-portrait'
  | 'archival-frame'
  | 'panorama-lead'
  | 'margin-lead'
  | 'monograph-center'
  | 'color-band-hero'
  | 'circle-portrait-lead'
  | 'editorial-poster'
  | 'split-banner-right';

export type Page2Variant =
  | 'two-column-essay'
  | 'process-sequence'
  | 'plate-commentary'
  | 'ruled-band-essay'
  | 'asymmetric-essay'
  | 'editorial-split'
  | 'timeline-spread'
  | 'feature-callout-essay';

export type Page3Variant =
  | 'photo-study-plate'
  | 'data-ledger'
  | 'margin-analysis'
  | 'comparative-table'
  | 'centered-photo-study'
  | 'scholarly-notes';

export type Page4Variant =
  | 'dual-essay-wrap'
  | 'ruled-folio-wrap'
  | 'observation-colophon'
  | 'quote-summary-wrap'
  | 'tinted-banner-wrap'
  | 'editorial-index-wrap';

export type DecorMotif = 'hairline' | 'corner-ticks' | 'top-band' | 'double-rule' | 'minimal';

/**
 * 4 distinct reference-inspired magazine design systems:
 * - pop-science   : radiant hero banner, yellow/amber highlight ribbon, right mini-photo fact sidebar, amber-framed numbered plate (inspired by gokkusagi.pdf)
 * - pastel-wave   : bright top photo fading softly via white gradient, pill kicker, dual-column hairline prose, organic wave footer, 2x3 tinted feature cards (inspired by kedilerin_ruyasi.pdf)
 * - modern-bento  : blended hero fading top-right, rounded highlight bento cards with circular photo & stat pill, dark section banners, sweeping dark+gold wave footer (inspired by muzik_ve_beyin.pdf)
 * - gallery-bleed : left page 100% edge-to-edge full-bleed photograph, right page serene gallery monograph with tracked subtitle, delicate epigraph, narrow prose column & drop cap (inspired by Spotted Owl spread)
 */
export type MagazineArchetype = 'pop-science' | 'pastel-wave' | 'modern-bento' | 'gallery-bleed';

export interface ArticlePalette {
  /** Dominant topic-matched editorial ink color (used for titles, headers, accents) */
  primary: string;
  /** Harmonious secondary accent color */
  secondary: string;
  /** Vivid highlight ribbon / badge accent (for pop-science ribbons, gold plaques, wave trims) */
  highlight: string;
  /** High-contrast ink color used on top of highlight ribbons */
  highlightText: string;
  /** Sweeping organic wave / dark footer band color */
  waveColor: string;
  /** Soft topic-tinted card surface background */
  cardBg: string;
  /** Subtle topic-tinted border color */
  cardBorder: string;
  /** High-contrast dark header band background (for poster / color-band openings) */
  bandBg: string;
  /** Crisp light text used over bandBg */
  bandText: string;
  /** Soft paper tint wash for alternate insets */
  tintLight: string;
  tintMid: string;
  /** Four gentle topic-harmonized paper stocks for pages 1..4 */
  pageBg: [string, string, string, string];
  pageDark: [boolean, boolean, boolean, boolean];
  pageTexture: [string, string, string, string];
  /** Structural ink colors */
  ink: string;
  mutedInk: string;
}

export interface ArticleArtDirection {
  styleName: string;
  archetype: MagazineArchetype;
  p1: Page1Variant;
  p2: Page2Variant;
  p3: Page3Variant;
  p4: Page4Variant;
  decorMotif: DecorMotif;
  /** Kept null because all SVG shape diagrams have been replaced with real photography */
  diagram: null;
  palette: ArticlePalette;
  stampLabel: string;
  photoTone: 'natural' | 'warm' | 'cool' | 'sepia';
}

interface PaletteSeed {
  primary: string;
  secondary: string;
  highlight?: string;
  highlightText?: string;
  waveColor?: string;
  paper: string; // base ultra-light page tint
  paperAlt: string; // subtle companion tint
  cardBg: string;
  cardBorder: string;
  photoTone: ArticleArtDirection['photoTone'];
  styleLabel: string;
}

const ARCHETYPE_DEFAULTS: Record<string, { highlight: string; highlightText: string; waveColor: string }> = {
  rainbow: { highlight: '#F2B705', highlightText: '#142544', waveColor: '#0F5EA8' },
  'sky-scattering': { highlight: '#E5B22C', highlightText: '#0E2947', waveColor: '#0E3A6E' },
  volcano: { highlight: '#F58A1F', highlightText: '#221008', waveColor: '#7A2414' },
  aurora: { highlight: '#6AD1B2', highlightText: '#0B2E26', waveColor: '#124E41' },
  'cat-dream': { highlight: '#F2C94C', highlightText: '#1A2B3C', waveColor: '#2596D1' },
  octopus: { highlight: '#F09BB9', highlightText: '#3A1123', waveColor: '#692140' },
  honeybee: { highlight: '#F4C430', highlightText: '#2E1B04', waveColor: '#7D4B07' },
  dolphin: { highlight: '#7FD6EB', highlightText: '#092B38', waveColor: '#0E5570' },
  owl: { highlight: '#D8B98C', highlightText: '#24180F', waveColor: '#3B2B1D' },
  'deep-ocean': { highlight: '#52C4D4', highlightText: '#072433', waveColor: '#0B354B' },
  'music-brain': { highlight: '#E0B038', highlightText: '#132347', waveColor: '#14274E' },
  brain: { highlight: '#E8B84A', highlightText: '#201036', waveColor: '#3B2064' },
  'ai-network': { highlight: '#4CC9C0', highlightText: '#0B233D', waveColor: '#123163' },
  'internet-packets': { highlight: '#50C1E9', highlightText: '#0B2542', waveColor: '#0E2D59' },
  'sleep-cycle': { highlight: '#9DB4F0', highlightText: '#171C3B', waveColor: '#232B5C' },
  dreams: { highlight: '#C9B2F2', highlightText: '#1F1436', waveColor: '#3A2660' },
  'turkish-coffee': { highlight: '#DFAD5A', highlightText: '#261409', waveColor: '#4A2412' },
  glassmaking: { highlight: '#F59F2A', highlightText: '#291006', waveColor: '#732312' },
  flamingo: { highlight: '#F5A6BE', highlightText: '#421024', waveColor: '#8F264C' },
  'ancient-tree': { highlight: '#A8C67F', highlightText: '#1D2912', waveColor: '#2D4F2C' },
  'space-station': { highlight: '#E2B649', highlightText: '#101F3B', waveColor: '#142A52' },
  'time-zones': { highlight: '#EAB844', highlightText: '#0E2A36', waveColor: '#164154' },
};

function makePalette(seed: PaletteSeed, visualKey: string): ArticlePalette {
  const custom = ARCHETYPE_DEFAULTS[visualKey];
  const highlight = seed.highlight ?? custom?.highlight ?? '#E8B838';
  const highlightText = seed.highlightText ?? custom?.highlightText ?? '#1C1917';
  const waveColor = seed.waveColor ?? custom?.waveColor ?? seed.primary;

  return {
    primary: seed.primary,
    secondary: seed.secondary,
    highlight,
    highlightText,
    waveColor,
    cardBg: seed.cardBg,
    cardBorder: seed.cardBorder,
    bandBg: waveColor,
    bandText: '#FAF7F0',
    tintLight: seed.cardBg,
    tintMid: seed.paperAlt,
    pageBg: [seed.paper, seed.paperAlt, seed.paper, seed.paperAlt],
    pageDark: [false, false, false, false],
    pageTexture: ['', '', '', ''],
    ink: '#221E1A',
    mutedInk: '#5C5248',
  };
}

/**
 * 50 UNIQUE, TOPIC-MATCHED COLOR PALETTES:
 * Every article has its own color personality directly inspired by its real photography
 * and scientific/cultural subject matter — never a uniform burgundy book!
 */
const TOPIC_PALETTES: Record<string, PaletteSeed> = {
  // Chapter 1: Doğa ve Evren
  rainbow: {
    primary: '#2A3E84',
    secondary: '#A63A5C',
    paper: '#F7F8FC',
    paperAlt: '#F3F5FA',
    cardBg: '#ECEFF8',
    cardBorder: 'rgba(42, 62, 132, 0.24)',
    photoTone: 'natural',
    styleLabel: 'Tayf Monografisi',
  },
  'sky-scattering': {
    primary: '#164F85',
    secondary: '#2B7BB5',
    paper: '#F4F8FC',
    paperAlt: '#EDF4FA',
    cardBg: '#E6F0F8',
    cardBorder: 'rgba(22, 79, 133, 0.22)',
    photoTone: 'cool',
    styleLabel: 'Atmosfer Fiziği Atlası',
  },
  lightning: {
    primary: '#21304C',
    secondary: '#B37314',
    paper: '#F5F6F9',
    paperAlt: '#EFF1F5',
    cardBg: '#E8ECF2',
    cardBorder: 'rgba(33, 48, 76, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Fırtına Raporu',
  },
  snowflake: {
    primary: '#1A5E78',
    secondary: '#4E8BA3',
    paper: '#F3F8FA',
    paperAlt: '#ECF3F6',
    cardBg: '#E4EFF3',
    cardBorder: 'rgba(26, 94, 120, 0.22)',
    photoTone: 'cool',
    styleLabel: 'Kristalografi Yaprağı',
  },
  volcano: {
    primary: '#9B2C16',
    secondary: '#443733',
    paper: '#FCF6F2',
    paperAlt: '#F7EEE8',
    cardBg: '#F4E5DC',
    cardBorder: 'rgba(155, 44, 22, 0.24)',
    photoTone: 'warm',
    styleLabel: 'Volkanoloji Levhası',
  },
  earthquake: {
    primary: '#824624',
    secondary: '#596342',
    paper: '#FAF6F0',
    paperAlt: '#F4ECE2',
    cardBg: '#EFE5D6',
    cardBorder: 'rgba(130, 70, 36, 0.24)',
    photoTone: 'warm',
    styleLabel: 'Tektonik Saha Dosyası',
  },
  'deep-ocean': {
    primary: '#0E425C',
    secondary: '#1D7C8A',
    paper: '#F1F7F9',
    paperAlt: '#E8F2F5',
    cardBg: '#DFECF0',
    cardBorder: 'rgba(14, 66, 92, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Oşinografi Atlası',
  },
  aurora: {
    primary: '#145C4A',
    secondary: '#5A3A85',
    paper: '#F2F8F6',
    paperAlt: '#EBF4F1',
    cardBg: '#E1EFEA',
    cardBorder: 'rgba(20, 92, 74, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Kutup Işıkları Dosyası',
  },

  // Chapter 2: Hayvanlar Dünyası
  'cat-dream': {
    primary: '#1E80C0',
    secondary: '#F2C94C',
    paper: '#F4FAFE',
    paperAlt: '#EAF5FC',
    cardBg: '#E1F1FA',
    cardBorder: 'rgba(30, 128, 192, 0.22)',
    photoTone: 'warm',
    styleLabel: 'Davranış Bilimi Yaprağı',
  },
  octopus: {
    primary: '#7D2C4E',
    secondary: '#1D606B',
    paper: '#FAF4F7',
    paperAlt: '#F3EBF0',
    cardBg: '#EFE3E9',
    cardBorder: 'rgba(125, 44, 78, 0.24)',
    photoTone: 'natural',
    styleLabel: 'Deniz Biyolojisi Levhası',
  },
  honeybee: {
    primary: '#915C0B',
    secondary: '#5C3B14',
    paper: '#FCF9F0',
    paperAlt: '#F7F1E2',
    cardBg: '#F2E7CE',
    cardBorder: 'rgba(145, 92, 11, 0.26)',
    photoTone: 'warm',
    styleLabel: 'Kovan Ekolojisi Dosyası',
  },
  dolphin: {
    primary: '#145E7C',
    secondary: '#378C94',
    paper: '#F2F8FB',
    paperAlt: '#EAF3F7',
    cardBg: '#E0EEF4',
    cardBorder: 'rgba(20, 94, 124, 0.22)',
    photoTone: 'cool',
    styleLabel: 'Deniz Memelileri Atlası',
  },
  ants: {
    primary: '#2C5C2A',
    secondary: '#734D2A',
    paper: '#F4F8F2',
    paperAlt: '#EDF3E9',
    cardBg: '#E3ECDE',
    cardBorder: 'rgba(44, 92, 42, 0.24)',
    photoTone: 'natural',
    styleLabel: 'Koloni Gözlem Levhası',
  },
  owl: {
    primary: '#4A3626',
    secondary: '#3D4E68',
    paper: '#F8F5F1',
    paperAlt: '#F1ECE5',
    cardBg: '#EAE2D7',
    cardBorder: 'rgba(74, 54, 38, 0.24)',
    photoTone: 'natural',
    styleLabel: 'Gece Yırtıcıları Monografisi',
  },
  chameleon: {
    primary: '#1E6E42',
    secondary: '#758A24',
    paper: '#F3F9F4',
    paperAlt: '#EAF3EC',
    cardBg: '#E0EFE4',
    cardBorder: 'rgba(30, 110, 66, 0.24)',
    photoTone: 'natural',
    styleLabel: 'Kromatik Biyoloji Levhası',
  },
  migration: {
    primary: '#8C4E28',
    secondary: '#2A597A',
    paper: '#FAF6F1',
    paperAlt: '#F4EDE4',
    cardBg: '#EFE4D7',
    cardBorder: 'rgba(140, 78, 40, 0.24)',
    photoTone: 'warm',
    styleLabel: 'Göç Yolları Atlası',
  },

  // Chapter 3: Bilim ve Teknoloji
  brain: {
    primary: '#4A2C78',
    secondary: '#9E4266',
    paper: '#F7F4FA',
    paperAlt: '#F0EBF5',
    cardBg: '#EAE2F2',
    cardBorder: 'rgba(74, 44, 120, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Sinirbilim Dosyası',
  },
  'ai-network': {
    primary: '#1A4587',
    secondary: '#1B7D82',
    paper: '#F3F6FB',
    paperAlt: '#EBF0F8',
    cardBg: '#E2EAF6',
    cardBorder: 'rgba(26, 69, 135, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Hesaplama Mimarisi Dosyası',
  },
  'internet-packets': {
    primary: '#133C70',
    secondary: '#187EA3',
    paper: '#F2F6FA',
    paperAlt: '#E9F0F6',
    cardBg: '#DFEAF3',
    cardBorder: 'rgba(19, 60, 112, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Fiber Ağ Monografisi',
  },
  robotics: {
    primary: '#2D465C',
    secondary: '#A65226',
    paper: '#F4F6F8',
    paperAlt: '#ECEFF3',
    cardBg: '#E3E8EE',
    cardBorder: 'rgba(45, 70, 92, 0.24)',
    photoTone: 'natural',
    styleLabel: 'Robotik Mühendislik Levhası',
  },
  'space-silence': {
    primary: '#202854',
    secondary: '#4E5D8C',
    paper: '#F4F5FA',
    paperAlt: '#ECEDF5',
    cardBg: '#E3E5F1',
    cardBorder: 'rgba(32, 40, 84, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Uzay Akustiği Raporu',
  },
  'solar-energy': {
    primary: '#A35810',
    secondary: '#244A75',
    paper: '#FCF7F0',
    paperAlt: '#F6EEE2',
    cardBg: '#F1E5D2',
    cardBorder: 'rgba(163, 88, 16, 0.24)',
    photoTone: 'warm',
    styleLabel: 'Enerji Dönüşüm Levhası',
  },
  'electricity-history': {
    primary: '#8A5616',
    secondary: '#7D3B24',
    paper: '#FBF7F0',
    paperAlt: '#F4EDE1',
    cardBg: '#EEE3CE',
    cardBorder: 'rgba(138, 86, 22, 0.24)',
    photoTone: 'warm',
    styleLabel: 'Elektrik Tarihi Arşivi',
  },
  'smartphone-waves': {
    primary: '#26536E',
    secondary: '#A35E34',
    paper: '#F3F7F9',
    paperAlt: '#EBF1F4',
    cardBg: '#E2ECF0',
    cardBorder: 'rgba(38, 83, 110, 0.24)',
    photoTone: 'natural',
    styleLabel: 'İletişim Dalgaları Dosyası',
  },

  // Chapter 4: İnsan ve Psikoloji
  'memory-fade': {
    primary: '#694935',
    secondary: '#8C5B54',
    paper: '#FAF6F2',
    paperAlt: '#F3ECE5',
    cardBg: '#ECE2D8',
    cardBorder: 'rgba(105, 73, 53, 0.24)',
    photoTone: 'sepia',
    styleLabel: 'Bellek Araştırmaları',
  },
  'sleep-cycle': {
    primary: '#2F3870',
    secondary: '#6B5D96',
    paper: '#F4F5FA',
    paperAlt: '#ECEDF5',
    cardBg: '#E4E6F2',
    cardBorder: 'rgba(47, 56, 112, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Uyku Döngüsü Monografisi',
  },
  dreams: {
    primary: '#4D357A',
    secondary: '#4A6E8C',
    paper: '#F6F4FA',
    paperAlt: '#EFEBF5',
    cardBg: '#E8E2F2',
    cardBorder: 'rgba(77, 53, 122, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Gece Zihni Atlası',
  },
  'music-brain': {
    primary: '#14274E',
    secondary: '#C99626',
    paper: '#F7F8FC',
    paperAlt: '#EEF1F7',
    cardBg: '#E7EDF6',
    cardBorder: 'rgba(20, 39, 78, 0.22)',
    photoTone: 'warm',
    styleLabel: 'Müzik ve Nörobilim',
  },
  'memory-library': {
    primary: '#5C3C22',
    secondary: '#2D5944',
    paper: '#FAF6F0',
    paperAlt: '#F2ECE2',
    cardBg: '#EBE1D2',
    cardBorder: 'rgba(92, 60, 34, 0.24)',
    photoTone: 'sepia',
    styleLabel: 'Zihin Arşivi Levhası',
  },
  laughter: {
    primary: '#A64226',
    secondary: '#AD7A20',
    paper: '#FCF6F2',
    paperAlt: '#F7EDE6',
    cardBg: '#F3E3D6',
    cardBorder: 'rgba(166, 66, 38, 0.24)',
    photoTone: 'warm',
    styleLabel: 'Sosyal Psikoloji Yaprağı',
  },
  'habit-loop': {
    primary: '#94452E',
    secondary: '#3E694C',
    paper: '#FAF6F2',
    paperAlt: '#F3EDE6',
    cardBg: '#EFE3D9',
    cardBorder: 'rgba(148, 69, 46, 0.22)',
    photoTone: 'warm',
    styleLabel: 'Davranış Döngüsü Notları',
  },
  'language-brain': {
    primary: '#1C5763',
    secondary: '#7D2E3C',
    paper: '#F2F8F9',
    paperAlt: '#E9F2F4',
    cardBg: '#E0ECEF',
    cardBorder: 'rgba(28, 87, 99, 0.24)',
    photoTone: 'natural',
    styleLabel: 'Dilbilim Dosyası',
  },

  // Chapter 5: Tarih ve Kültür
  'paper-history': {
    primary: '#6B4C2E',
    secondary: '#4C6934',
    paper: '#FAF6EE',
    paperAlt: '#F3ECE0',
    cardBg: '#ECE1CE',
    cardBorder: 'rgba(107, 76, 46, 0.26)',
    photoTone: 'sepia',
    styleLabel: 'Kitap Tarihi Yaprağı',
  },
  'library-archive': {
    primary: '#6E2424',
    secondary: '#8A682C',
    paper: '#FAF4F1',
    paperAlt: '#F4EAE4',
    cardBg: '#EFE1D9',
    cardBorder: 'rgba(110, 36, 36, 0.24)',
    photoTone: 'sepia',
    styleLabel: 'Kütüphane Tarihi Arşivi',
  },
  'turkish-coffee': {
    primary: '#7E3E1C',
    secondary: '#3D2418',
    paper: '#FAF5EE',
    paperAlt: '#F3EBE0',
    cardBg: '#ECE0D0',
    cardBorder: 'rgba(126, 62, 28, 0.24)',
    photoTone: 'warm',
    styleLabel: 'Kültür Tarihi Yaprağı',
  },
  'sundial-time': {
    primary: '#58633A',
    secondary: '#916622',
    paper: '#F7F8F1',
    paperAlt: '#EFF1E6',
    cardBg: '#E6E9D8',
    cardBorder: 'rgba(88, 99, 58, 0.24)',
    photoTone: 'natural',
    styleLabel: 'Zaman Ölçümü Tarihi',
  },
  'ancient-city': {
    primary: '#874626',
    secondary: '#997238',
    paper: '#FAF5EE',
    paperAlt: '#F3EBDF',
    cardBg: '#EDE0CE',
    cardBorder: 'rgba(135, 70, 38, 0.24)',
    photoTone: 'warm',
    styleLabel: 'Arkeoloji Saha Atlası',
  },
  'maps-compass': {
    primary: '#1E4466',
    secondary: '#8C6726',
    paper: '#F3F6FA',
    paperAlt: '#EBF0F5',
    cardBg: '#E2EAF2',
    cardBorder: 'rgba(30, 68, 102, 0.24)',
    photoTone: 'sepia',
    styleLabel: 'Kartografi Arşivi',
  },
  'writing-origin': {
    primary: '#7F4726',
    secondary: '#59422A',
    paper: '#FAF5EE',
    paperAlt: '#F2EADF',
    cardBg: '#ECE0CF',
    cardBorder: 'rgba(127, 71, 38, 0.24)',
    photoTone: 'sepia',
    styleLabel: 'Epigrafi Monografisi',
  },

  // Chapter 6: Günlük Yaşam
  'honey-jar': {
    primary: '#9C640B',
    secondary: '#6B4518',
    paper: '#FCF8EE',
    paperAlt: '#F6F0DF',
    cardBg: '#F1E6CB',
    cardBorder: 'rgba(156, 100, 11, 0.26)',
    photoTone: 'warm',
    styleLabel: 'Doğal Kimya Levhası',
  },
  'onion-tears': {
    primary: '#7D2850',
    secondary: '#3E6938',
    paper: '#FAF4F7',
    paperAlt: '#F3EBF0',
    cardBg: '#EFE2E9',
    cardBorder: 'rgba(125, 40, 80, 0.24)',
    photoTone: 'natural',
    styleLabel: 'Mutfak Kimyası Dosyası',
  },
  'soap-molecule': {
    primary: '#1B6E7E',
    secondary: '#4888A3',
    paper: '#F2F8FA',
    paperAlt: '#E9F3F6',
    cardBg: '#DFEEF2',
    cardBorder: 'rgba(27, 110, 126, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Yüzey Bilimi Levhası',
  },
  'ice-floating': {
    primary: '#1B567C',
    secondary: '#4B8EB2',
    paper: '#F2F7FB',
    paperAlt: '#E9F2F8',
    cardBg: '#DFEBF4',
    cardBorder: 'rgba(27, 86, 124, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Su Fiziği Levhası',
  },
  'caffeine-adenosine': {
    primary: '#5C2F1B',
    secondary: '#966832',
    paper: '#FAF6F0',
    paperAlt: '#F3ECE2',
    cardBg: '#ECE1D3',
    cardBorder: 'rgba(92, 47, 27, 0.24)',
    photoTone: 'warm',
    styleLabel: 'Gündelik Kimya Dosyası',
  },
  'fridge-cool': {
    primary: '#1C695F',
    secondary: '#387691',
    paper: '#F2F8F7',
    paperAlt: '#E9F2F1',
    cardBg: '#DFEEEC',
    cardBorder: 'rgba(28, 105, 95, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Soğutma Teknolojisi Notları',
  },
  glassmaking: {
    primary: '#8A2B16',
    secondary: '#234B7A',
    paper: '#FAF5EC',
    paperAlt: '#F4EDE0',
    cardBg: '#EFE4CE',
    cardBorder: 'rgba(138, 43, 22, 0.24)',
    photoTone: 'warm',
    styleLabel: 'Zanaat ve Teknoloji Levhası',
  },

  // Chapter 7: İlginç Bilgiler
  flamingo: {
    primary: '#A6325C',
    secondary: '#6B3B63',
    paper: '#FCF4F7',
    paperAlt: '#F6EBF0',
    cardBg: '#F2E1E8',
    cardBorder: 'rgba(166, 50, 92, 0.24)',
    photoTone: 'natural',
    styleLabel: 'Ornitoloji Monografisi',
  },
  'ancient-tree': {
    primary: '#6B3820',
    secondary: '#2F5934',
    paper: '#F7F6F1',
    paperAlt: '#EFF0E6',
    cardBg: '#E6E9DA',
    cardBorder: 'rgba(47, 89, 52, 0.24)',
    photoTone: 'natural',
    styleLabel: 'Dendroloji Atlası',
  },
  'space-station': {
    primary: '#1E3B68',
    secondary: '#9C7426',
    paper: '#F3F6FA',
    paperAlt: '#EAEFF6',
    cardBg: '#E1E8F2',
    cardBorder: 'rgba(30, 59, 104, 0.24)',
    photoTone: 'cool',
    styleLabel: 'Yörünge Günlüğü',
  },
  'time-zones': {
    primary: '#1D5266',
    secondary: '#8A6322',
    paper: '#F2F7F9',
    paperAlt: '#E9F1F4',
    cardBg: '#E0ECEF',
    cardBorder: 'rgba(29, 82, 102, 0.24)',
    photoTone: 'warm',
    styleLabel: 'Meridyen ve Saat Atlası',
  },
};

const CHAPTER_FALLBACK: Record<ChapterId, PaletteSeed> = {
  'doga-ve-evren': TOPIC_PALETTES.rainbow,
  'hayvanlar-dunyasi': TOPIC_PALETTES.ants,
  'bilim-ve-teknoloji': TOPIC_PALETTES['ai-network'],
  'insan-ve-psikoloji': TOPIC_PALETTES['sleep-cycle'],
  'tarih-ve-kultur': TOPIC_PALETTES['paper-history'],
  'gunluk-yasam': TOPIC_PALETTES.glassmaking,
  'ilginc-bilgiler': TOPIC_PALETTES.flamingo,
};

const CHAPTER_STAMPS: Record<ChapterId, string> = {
  'doga-ve-evren': 'Doğa ve Evren',
  'hayvanlar-dunyasi': 'Hayvanlar Dünyası',
  'bilim-ve-teknoloji': 'Bilim ve Teknoloji',
  'insan-ve-psikoloji': 'İnsan ve Psikoloji',
  'tarih-ve-kultur': 'Tarih ve Kültür',
  'gunluk-yasam': 'Günlük Yaşam',
  'ilginc-bilgiler': 'İlginç Bilgiler',
};

const P1_CYCLE: Page1Variant[] = [
  'color-band-hero',
  'editorial-poster',
  'circle-portrait-lead',
  'broadsheet-plate',
  'split-banner-right',
  'panorama-lead',
  'margin-lead',
  'archival-frame',
  'split-portrait',
  'monograph-center',
];

const P2_CYCLE: Page2Variant[] = [
  'process-sequence',
  'timeline-spread',
  'two-column-essay',
  'feature-callout-essay',
  'plate-commentary',
  'asymmetric-essay',
  'ruled-band-essay',
  'editorial-split',
];

const P3_CYCLE: Page3Variant[] = [
  'photo-study-plate',
  'data-ledger',
  'margin-analysis',
  'comparative-table',
  'centered-photo-study',
  'scholarly-notes',
];

const P4_CYCLE: Page4Variant[] = [
  'dual-essay-wrap',
  'tinted-banner-wrap',
  'ruled-folio-wrap',
  'editorial-index-wrap',
  'observation-colophon',
  'quote-summary-wrap',
];

const MOTIF_CYCLE: DecorMotif[] = ['hairline', 'corner-ticks', 'top-band', 'double-rule', 'minimal'];

const ARCHETYPE_CYCLE: MagazineArchetype[] = [
  'pop-science',
  'pastel-wave',
  'modern-bento',
  'gallery-bleed',
];

/** Explicit art-directed spreads for flagship / signature articles matching the 4 reference designs */
const SIGNATURE_LAYOUTS: Partial<
  Record<string, Pick<ArticleArtDirection, 'archetype' | 'p1' | 'p2' | 'p3' | 'p4' | 'decorMotif'>>
> = {
  rainbow: { archetype: 'pop-science', p1: 'editorial-poster', p2: 'plate-commentary', p3: 'photo-study-plate', p4: 'tinted-banner-wrap', decorMotif: 'top-band' },
  'sky-scattering': { archetype: 'modern-bento', p1: 'color-band-hero', p2: 'two-column-essay', p3: 'comparative-table', p4: 'dual-essay-wrap', decorMotif: 'hairline' },
  lightning: { archetype: 'pop-science', p1: 'broadsheet-plate', p2: 'timeline-spread', p3: 'data-ledger', p4: 'quote-summary-wrap', decorMotif: 'top-band' },
  snowflake: { archetype: 'pastel-wave', p1: 'circle-portrait-lead', p2: 'two-column-essay', p3: 'photo-study-plate', p4: 'observation-colophon', decorMotif: 'minimal' },
  volcano: { archetype: 'pop-science', p1: 'color-band-hero', p2: 'timeline-spread', p3: 'centered-photo-study', p4: 'quote-summary-wrap', decorMotif: 'corner-ticks' },
  'deep-ocean': { archetype: 'gallery-bleed', p1: 'panorama-lead', p2: 'plate-commentary', p3: 'data-ledger', p4: 'dual-essay-wrap', decorMotif: 'hairline' },
  aurora: { archetype: 'pastel-wave', p1: 'editorial-poster', p2: 'feature-callout-essay', p3: 'margin-analysis', p4: 'editorial-index-wrap', decorMotif: 'top-band' },
  'cat-dream': { archetype: 'pastel-wave', p1: 'monograph-center', p2: 'feature-callout-essay', p3: 'scholarly-notes', p4: 'observation-colophon', decorMotif: 'minimal' },
  octopus: { archetype: 'modern-bento', p1: 'circle-portrait-lead', p2: 'asymmetric-essay', p3: 'data-ledger', p4: 'dual-essay-wrap', decorMotif: 'double-rule' },
  honeybee: { archetype: 'pop-science', p1: 'split-banner-right', p2: 'process-sequence', p3: 'photo-study-plate', p4: 'tinted-banner-wrap', decorMotif: 'corner-ticks' },
  dolphin: { archetype: 'pastel-wave', p1: 'split-portrait', p2: 'two-column-essay', p3: 'photo-study-plate', p4: 'quote-summary-wrap', decorMotif: 'minimal' },
  owl: { archetype: 'gallery-bleed', p1: 'panorama-lead', p2: 'plate-commentary', p3: 'scholarly-notes', p4: 'observation-colophon', decorMotif: 'hairline' },
  'ai-network': { archetype: 'modern-bento', p1: 'color-band-hero', p2: 'timeline-spread', p3: 'data-ledger', p4: 'editorial-index-wrap', decorMotif: 'top-band' },
  'internet-packets': { archetype: 'modern-bento', p1: 'split-banner-right', p2: 'process-sequence', p3: 'comparative-table', p4: 'tinted-banner-wrap', decorMotif: 'top-band' },
  brain: { archetype: 'modern-bento', p1: 'color-band-hero', p2: 'feature-callout-essay', p3: 'data-ledger', p4: 'quote-summary-wrap', decorMotif: 'top-band' },
  'sleep-cycle': { archetype: 'pastel-wave', p1: 'monograph-center', p2: 'timeline-spread', p3: 'margin-analysis', p4: 'observation-colophon', decorMotif: 'minimal' },
  dreams: { archetype: 'pastel-wave', p1: 'circle-portrait-lead', p2: 'asymmetric-essay', p3: 'scholarly-notes', p4: 'quote-summary-wrap', decorMotif: 'minimal' },
  'music-brain': { archetype: 'modern-bento', p1: 'split-banner-right', p2: 'feature-callout-essay', p3: 'photo-study-plate', p4: 'tinted-banner-wrap', decorMotif: 'top-band' },
  'turkish-coffee': { archetype: 'modern-bento', p1: 'archival-frame', p2: 'plate-commentary', p3: 'margin-analysis', p4: 'ruled-folio-wrap', decorMotif: 'double-rule' },
  glassmaking: { archetype: 'pop-science', p1: 'broadsheet-plate', p2: 'process-sequence', p3: 'photo-study-plate', p4: 'tinted-banner-wrap', decorMotif: 'corner-ticks' },
  flamingo: { archetype: 'gallery-bleed', p1: 'editorial-poster', p2: 'feature-callout-essay', p3: 'scholarly-notes', p4: 'observation-colophon', decorMotif: 'top-band' },
  'ancient-tree': { archetype: 'gallery-bleed', p1: 'panorama-lead', p2: 'plate-commentary', p3: 'centered-photo-study', p4: 'observation-colophon', decorMotif: 'hairline' },
  'space-station': { archetype: 'gallery-bleed', p1: 'editorial-poster', p2: 'editorial-split', p3: 'comparative-table', p4: 'quote-summary-wrap', decorMotif: 'hairline' },
  'time-zones': { archetype: 'pop-science', p1: 'circle-portrait-lead', p2: 'timeline-spread', p3: 'centered-photo-study', p4: 'observation-colophon', decorMotif: 'double-rule' },
};

export function getArticleArtDirection(article: Article): ArticleArtDirection {
  const n = Math.max(0, article.number - 1);
  const seed = TOPIC_PALETTES[article.visualKey] ?? CHAPTER_FALLBACK[article.chapterId];
  const sig = SIGNATURE_LAYOUTS[article.visualKey];

  // Coprime-step indexing guarantees adjacent articles never share the same layout combination
  const archetype =
    sig?.archetype ?? ARCHETYPE_CYCLE[(n * 3 + Math.floor(n / 4)) % ARCHETYPE_CYCLE.length];
  const p1 = sig?.p1 ?? P1_CYCLE[(n * 3 + Math.floor(n / 10)) % P1_CYCLE.length];
  const p2 = sig?.p2 ?? P2_CYCLE[(n * 5 + 2 + Math.floor(n / 8)) % P2_CYCLE.length];
  const p3 = sig?.p3 ?? P3_CYCLE[(n * 5 + 1) % P3_CYCLE.length];
  const p4 = sig?.p4 ?? P4_CYCLE[(n * 5 + 3) % P4_CYCLE.length];
  const decorMotif = sig?.decorMotif ?? MOTIF_CYCLE[n % MOTIF_CYCLE.length];

  return {
    styleName: `${seed.styleLabel} · No. ${String(article.number).padStart(2, '0')}`,
    archetype,
    p1,
    p2,
    p3,
    p4,
    decorMotif,
    diagram: null,
    stampLabel: CHAPTER_STAMPS[article.chapterId],
    photoTone: seed.photoTone,
    palette: makePalette(seed, article.visualKey),
  };
}

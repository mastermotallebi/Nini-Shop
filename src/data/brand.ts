export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  fullName: string;
  latinName: string;
  city: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'ninishop',
  persianName: 'نی‌نی شاپ',
  fullName: 'فروشگاه سیسمونی نی‌نی شاپ',
  latinName: 'Nini Shop',
  city: 'اصفهان',
  domainTitle: 'سیسمونی، پوشاک نوزاد و لوازم مراقبت کودک',
  slogan: 'همراه لطیف و مطمئن روزهای نخست مادری',
  description:
    'فروشگاه سیسمونی نی‌نی شاپ در اصفهان؛ عرضه‌کننده انواع لوازم سیسمونی، پوشاک نوزاد، لوازم تغذیه، بهداشت و مراقبت کودک و اکسسوری‌های نوزادی با تمرکز بر محصولات برندهای اِلا (Ella) و مامس کیوتی (Moms Cutie).',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی ثبت‌شده در این صفحه نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/456469852_431320812633973_7987223414076931073_n_f4635d6d.jpg`,
  palette: {
    primary: '#d9232a',
    primaryHover: '#b81b21',
    primarySoft: 'rgba(217, 35, 42, 0.1)',
    secondary: '#047e3d',
    background: '#f8fafc',
    surface: '#ffffff',
    surfaceAlt: '#f1f5f9',
    text: '#171d33',
    muted: '#56607a',
    border: '#e2e8f0',
    dark: '#23338e',
    darkElevated: '#1a2772',
  },
  searchKeywords: [
    'ست بیمارستانی نوزاد',
    'کالسکه اِلا',
    'پوشاک مامس کیوتی',
    'شیشه‌شیر ضدنفخ',
    'کیف لوازم نوزاد',
    'حوله و شامپو کودک',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}

export type CategoryId =
  | 'all'
  | 'layette'
  | 'clothing'
  | 'feeding'
  | 'hygiene'
  | 'gear'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام اقلام سیسمونی، پوشاک، تغذیه و مراقبت نوزاد در نی‌نی شاپ',
  },
  {
    id: 'layette',
    title: 'ست سیسمونی و خواب',
    shortTitle: 'سیسمونی',
    description: 'قنداق فرنگی، تشک گارددار و ست‌های خواب لطیف نوزادی',
  },
  {
    id: 'clothing',
    title: 'پوشاک نوزاد',
    shortTitle: 'پوشاک',
    description: 'ست‌های بیمارستانی، بادی و سرهمی‌های پنبه‌ای برند مامس کیوتی',
  },
  {
    id: 'feeding',
    title: 'تغذیه و شیردهی',
    shortTitle: 'تغذیه',
    description: 'شیشه‌شیر، پیش‌بند سیلیکونی، قاشق نرم و ملزومات تغذیه کمکی',
  },
  {
    id: 'hygiene',
    title: 'بهداشت و حمام',
    shortTitle: 'بهداشت',
    description: 'شامپو و لوسیون ملایم، حوله کلاه‌دار و برس موی نرم کودک',
  },
  {
    id: 'gear',
    title: 'کالسکه و تجهیزات',
    shortTitle: 'تجهیزات',
    description: 'کالسکه‌های مسافرتی اِلا و آغوشی‌های ارگونومیک حمل نوزاد',
  },
  {
    id: 'accessories',
    title: 'کیف و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کوله‌پشتی مادر و کودک، پستانک ارتودنسی و دندان‌گیر',
  },
];

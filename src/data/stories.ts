import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'baby'
  | 'shirt'
  | 'bottle'
  | 'bath'
  | 'stroller'
  | 'bag'
  | 'moon'
  | 'heart';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-hospital-set',
    title: 'ساک بیمارستان',
    icon: 'shirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ست ۵ تکه بیمارستانی مامس کیوتی',
        caption: 'بافت نرم پنبه‌ای با دوخت تخت و بدون حساسیت برای اولین روزهای تولد.',
        accentLabel: 'برند Moms Cutie',
        targetProductId: 'moms-cutie-hospital-set',
        gradientClass: 'from-[#1b2342] via-[#2b3f54] to-[#1b2342]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب سایز و رنگ دلخواه نوزاد',
        caption: 'امکان بررسی سایزبندی ۰ تا ۳ و ۳ تا ۶ ماه پیش از افزودن به سبد خرید.',
        accentLabel: 'پوشاک نوزاد',
        targetProductId: 'moms-cutie-hospital-set',
        gradientClass: 'from-[#1b2342] via-[#234538] to-[#1b2342]',
      },
    ],
  },
  {
    id: 'story-stroller',
    title: 'کالسکه اِلا',
    icon: 'stroller',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کالسکه تاشو Cabin Fold برند اِلا',
        caption: 'جمع‌شدن سریع، فریم آلومینیومی سبک و سایبان گسترده مناسب پیاده‌روی و سفر.',
        accentLabel: 'برند Ella',
        targetProductId: 'ella-compact-stroller',
        gradientClass: 'from-[#1b2342] via-[#3a332d] to-[#1b2342]',
      },
    ],
  },
  {
    id: 'story-feeding',
    title: 'تغذیه نوزاد',
    icon: 'bottle',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ست شیشه‌شیر ضدنفخ و پیش‌بند سیلیکونی',
        caption: 'طراحی ارگونومیک با سرشیشه نرم و لوازم غذای کمکی بدون BPA.',
        accentLabel: 'تغذیه و شیردهی',
        targetProductId: 'nini-feeding-bottle-set',
        gradientClass: 'from-[#1b2342] via-[#21453a] to-[#1b2342]',
      },
    ],
  },
  {
    id: 'story-bath',
    title: 'حمام و مراقبت',
    icon: 'bath',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'پک بهداشت حمام و حوله کلاه‌دار',
        caption: 'ترکیب شامپو و لوسیون ملایم به همراه برس چوبی و حوله پنبه‌ای.',
        accentLabel: 'بهداشت کودک',
        targetProductId: 'nini-bath-care-kit',
        gradientClass: 'from-[#1b2342] via-[#303d5c] to-[#1b2342]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'کیف لوازم نوزاد',
    icon: 'bag',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کوله‌پشتی جادار اِلا با پد تعویض',
        caption: 'جیب عایق شیشه‌شیر، قلاب کالسکه و چیدمان منظم وسایل مادر و کودک.',
        accentLabel: 'اکسسوری کاربردی',
        targetProductId: 'ella-diaper-backpack',
        gradientClass: 'from-[#1b2342] via-[#40342f] to-[#1b2342]',
      },
    ],
  },
  {
    id: 'story-sleep',
    title: 'آشیانه خواب',
    icon: 'moon',
    slides: [
      {
        id: 'st-6-1',
        headline: 'تشک گارددار و آشیانه خواب مامس کیوتی',
        caption: 'محیطی امن و لطیف با روکش نخی زیپ‌دار و بالش فرم‌دهنده.',
        accentLabel: 'ست سیسمونی',
        targetProductId: 'moms-cutie-crib-nest',
        gradientClass: 'from-[#1b2342] via-[#2b3459] to-[#1b2342]',
      },
    ],
  },
  {
    id: 'story-carrier',
    title: 'آغوشی اِلا',
    icon: 'baby',
    slides: [
      {
        id: 'st-7-1',
        headline: 'آغوشی ارگونومیک با پنل تنفس‌پذیر',
        caption: 'حمل ایمن نوزاد با تقسیم وزن استاندارد روی شانه و کمر والدین.',
        accentLabel: 'تجهیزات حمل',
        targetProductId: 'ella-ergonomic-carrier',
        gradientClass: 'from-[#1b2342] via-[#254440] to-[#1b2342]',
      },
    ],
  },
  {
    id: 'story-swaddle',
    title: 'قنداق و پتو',
    icon: 'heart',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ست قنداق فرنگی و پتو بافت مامس کیوتی',
        caption: 'گرم و لطیف برای روزهای اول تولد و همراهی با ساک بیمارستان.',
        accentLabel: 'مناسب سیسمونی',
        targetProductId: 'moms-cutie-swaddle-set',
        gradientClass: 'from-[#1b2342] via-[#49323a] to-[#1b2342]',
      },
    ],
  },
];

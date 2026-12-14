import type { CategoryId } from './categories';

import heroLayetteImg from '../assets/images/hero_nini_layette_1797246121230.jpg';
import ellaStrollerImg from '../assets/images/product_ella_stroller_1797246122390.jpg';
import momsCutieClothingImg from '../assets/images/product_moms_cutie_clothing_1797246123282.jpg';
import feedingSetImg from '../assets/images/product_baby_feeding_set_1797246122042.jpg';
import bathCareImg from '../assets/images/product_baby_skincare_bath_1797246122451.jpg';
import diaperBagImg from '../assets/images/product_diaper_bag_1797246123191.jpg';
import swaddleBlanketSvg from '../assets/images/product_swaddle_blanket.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-layette',
    eyebrow: 'فروشگاه سیسمونی نی‌نی شاپ · اصفهان',
    title: 'سیسمونی کامل با لطافت و آرامش',
    subtitle:
      'گزیده‌ای از پوشاک نوزاد، ست‌های بیمارستانی و لوازم مراقبت کودک با تمرکز بر برندهای اِلا و مامس کیوتی',
    ctaLabel: 'مشاهده ست بیمارستانی',
    targetProductId: 'moms-cutie-hospital-set',
    image: heroLayetteImg,
    gradientBg: 'from-[#23338e] via-[#1c2a75] to-[#15205c]',
  },
  {
    id: 'slide-ella-gear',
    eyebrow: 'تجهیزات حمل و گردش کودک',
    title: 'کالسکه مسافرتی اِلا مدل Cabin Fold',
    subtitle:
      'طراحی سبک و تاشو با سایبان استاندارد و کمربند ۵ نقطه‌ای برای پیاده‌روی‌های راحت مادر و نوزاد',
    ctaLabel: 'بررسی کالسکه اِلا',
    targetProductId: 'ella-compact-stroller',
    image: ellaStrollerImg,
    gradientBg: 'from-[#047e3d] via-[#066934] to-[#1b2b6b]',
  },
  {
    id: 'slide-feeding',
    eyebrow: 'تغذیه سالم و ایمن کودک',
    title: 'شیشه‌شیر ضدنفخ و ظروف سیلیکونی',
    subtitle:
      'ست‌های تغذیه بدون BPA، پیش‌بندهای نرم و لوازم کمکی متناسب با ماه‌های اول رشد نوزاد',
    ctaLabel: 'مشاهده لوازم تغذیه',
    targetCategory: 'feeding',
    image: feedingSetImg,
    gradientBg: 'from-[#8a307f] via-[#532b7a] to-[#23338e]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-clothing',
    tag: 'پوشاک نوزاد',
    title: 'ست‌های مامس کیوتی',
    subtitle: 'نخ پنبه نرم و ضدحساسیت',
    categoryId: 'clothing',
    image: momsCutieClothingImg,
    surfaceGradient: 'from-[#05984a] via-[#047e3d] to-[#035e2d]',
  },
  {
    id: 'quad-gear',
    tag: 'حمل و گردش',
    title: 'کالسکه و آغوشی اِلا',
    subtitle: 'سبک، تاشو و ارگونومیک',
    categoryId: 'gear',
    image: ellaStrollerImg,
    surfaceGradient: 'from-[#23338e] via-[#1c2973] to-[#141e59]',
  },
  {
    id: 'quad-hygiene',
    tag: 'حمام و پوست لطیف',
    title: 'بهداشت و مراقبت کودک',
    subtitle: 'شامپو ملایم و حوله کلاه‌دار',
    categoryId: 'hygiene',
    image: bathCareImg,
    surfaceGradient: 'from-[#cc580a] via-[#b84a06] to-[#963a04]',
  },
  {
    id: 'quad-accessories',
    tag: 'همراه بیرون از منزل',
    title: 'کیف لوازم نوزاد و اکسسوری',
    subtitle: 'چیدمان منظم وسایل کودک',
    categoryId: 'accessories',
    image: diaperBagImg,
    surfaceGradient: 'from-[#d9232a] via-[#b81b21] to-[#8f1318]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-ella', name: 'Ella', subtitle: 'تجهیزات و لوازم نوزاد اِلا' },
  { id: 'b-momscutie', name: 'Moms Cutie', subtitle: 'پوشاک و سیسمونی مامس کیوتی' },
  { id: 'b-ninishop', name: 'Nini Shop', subtitle: 'فروشگاه سیسمونی اصفهان' },
  { id: 'b-ella-care', name: 'Ella Feeding', subtitle: 'لوازم تغذیه و شیردهی' },
  { id: 'b-cutie-sleep', name: 'Cutie Sleep', subtitle: 'ست خواب و تشک نوزاد' },
  { id: 'b-ella-travel', name: 'Ella Travel', subtitle: 'کالسکه و کیف مادر و کودک' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-moms-bath', name: 'Moms Bath', subtitle: 'حوله و لوازم حمام کودک' },
  { id: 'b-ella-comfort', name: 'Ella Comfort', subtitle: 'آغوشی و تجهیزات حمل' },
  { id: 'b-cutie-cotton', name: 'Organic Cotton', subtitle: 'لباس‌های نخی بدوتولد' },
  { id: 'b-ella-silicone', name: 'Soft Silicone', subtitle: 'پیش‌بند و دندان‌گیر ایمن' },
  { id: 'b-nini-isfahan', name: 'Isfahan Layette', subtitle: 'مجموعه تخصصی سیسمونی' },
  { id: 'b-moms-gift', name: 'Gift Boxes', subtitle: 'باکس هدیه نوزادی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-layette',
    title: 'ست سیسمونی و خواب نوزاد',
    subtitle: 'قنداق فرنگی، آشیانه خواب و پتوهای بافت لطیف مامس کیوتی',
    categoryId: 'layette',
    image: swaddleBlanketSvg,
  },
  {
    id: 'spot-hygiene',
    title: 'بهداشت، حمام و مراقبت روزانه',
    subtitle: 'محصولات ملایم مراقبت از پوست نوزاد و حوله‌های کلاه‌دار',
    categoryId: 'hygiene',
    image: bathCareImg,
  },
];

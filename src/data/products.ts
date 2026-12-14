import type { CategoryId } from './categories';

import ellaStrollerImg from '../assets/images/product_ella_stroller_1797246122390.jpg';
import momsCutieClothingImg from '../assets/images/product_moms_cutie_clothing_1797246123282.jpg';
import feedingSetImg from '../assets/images/product_baby_feeding_set_1797246122042.jpg';
import bathCareImg from '../assets/images/product_baby_skincare_bath_1797246122451.jpg';
import diaperBagImg from '../assets/images/product_diaper_bag_1797246123191.jpg';
import babyCarrierSvg from '../assets/images/product_baby_carrier.svg';
import swaddleBlanketSvg from '../assets/images/product_swaddle_blanket.svg';
import pacifierClipSvg from '../assets/images/product_pacifier_clip.svg';
import cribNestSvg from '../assets/images/product_crib_nest.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'moms-cutie-hospital-set',
    title: 'ست بیمارستانی ۵ تکه پنبه‌ای نوزاد مامس کیوتی',
    englishModel: 'Moms Cutie Newborn 5-Piece Set',
    brandName: 'Moms Cutie',
    categoryId: 'clothing',
    categoryLabel: 'پوشاک نوزاد',
    image: momsCutieClothingImg,
    gallery: [momsCutieClothingImg, swaddleBlanketSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ست لباس نوزادی شامل بادی دکمه‌دار، بلوز، شلوار جوراب‌دار، کلاه گرهی و پاپوش نرم از نخ پنبه لطیف.',
    fullDescription:
      'این ست ۵ تکه برند مامس کیوتی با بافت نرم و ضدحساسیت برای روزهای نخست تولد طراحی شده است. دوخت تخت درزهای داخلی مانع از آزردگی پوست لطیف نوزاد می‌شود و دکمه‌های فشاری تعویض لباس را ساده می‌کنند. (مشخصات، قیمت و موجودی این کالا به‌صورت نمونه نمایشی درج شده‌اند.)',
    variants: [
      {
        id: 'mc-sage-03',
        label: 'سبز مریم‌گلی · سایز ۰ تا ۳ ماه',
        colorName: 'سبز مریم‌گلی و کرم',
        colorHex: '#8da393',
        optionGroupLabel: 'سایز و رده سنی',
        optionValue: '۰ تا ۳ ماه · ۵ تکه',
        price: 1480000,
        originalPrice: 1720000,
        stock: 9,
        image: momsCutieClothingImg,
      },
      {
        id: 'mc-cream-03',
        label: 'کرم نباتی · سایز ۰ تا ۳ ماه',
        colorName: 'کرم نباتی',
        colorHex: '#ede3d2',
        optionGroupLabel: 'سایز و رده سنی',
        optionValue: '۰ تا ۳ ماه · ۵ تکه',
        price: 1480000,
        originalPrice: 1720000,
        stock: 5,
        image: momsCutieClothingImg,
      },
      {
        id: 'mc-sage-36',
        label: 'سبز مریم‌گلی · سایز ۳ تا ۶ ماه',
        colorName: 'سبز مریم‌گلی و کرم',
        colorHex: '#6c8473',
        optionGroupLabel: 'سایز و رده سنی',
        optionValue: '۳ تا ۶ ماه · ۵ تکه',
        price: 1560000,
        stock: 0,
        image: momsCutieClothingImg,
      },
    ],
    specs: [
      { label: 'برند', value: 'مامس کیوتی (Moms Cutie)' },
      { label: 'جنس پارچه', value: 'نخ پنبه لطیف و تنفس‌پذیر (اطلاعات نمونه)' },
      { label: 'اقلام بسته', value: 'بادی دکمه‌دار، بلوز آستین‌بلند، کلاه، پاپوش و دورپیچ سبک' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشو با آب ولرم ۳۰ درجه و شوینده ملایم کودک' },
      { label: 'رده سنی', value: 'بدوتولد تا ۶ ماه (وابسته به سایز انتخابی)' },
    ],
    faqs: [
      {
        question: 'آیا سایز ۰ تا ۳ ماه برای ساک بیمارستان مناسب است؟',
        answer: 'بله، این سایز در نمونه‌های ست بیمارستانی برای روزهای اول تولد تا حدود ۶۰ سانتی‌متر قد در نظر گرفته می‌شود.',
      },
      {
        question: 'چرا از نخ پنبه با درز تخت استفاده شده است؟',
        answer: 'بافت نرم پنبه از تعریق جلوگیری می‌کند و درزهای صاف روی پوست حساس نوزاد رد نمی‌اندازند.',
      },
    ],
  },
  {
    id: 'ella-compact-stroller',
    title: 'کالسکه مسافرتی تاشو اِلا مدل Cabin Fold',
    englishModel: 'Ella Cabin Fold Stroller',
    brandName: 'Ella',
    categoryId: 'gear',
    categoryLabel: 'کالسکه و تجهیزات',
    image: ellaStrollerImg,
    gallery: [ellaStrollerImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب والدین',
    bestSellerRank: 2,
    shortDescription:
      'کالسکه سبک با فریم آلومینیومی، سایبان چندحالته، کمربند ایمنی ۵ نقطه‌ای و سبد وسایل جادار.',
    fullDescription:
      'کالسکه اِلا مدل Cabin Fold برای جابه‌جایی آسان در سفرهای شهری و صندوق خودرو طراحی شده است. پشتی قابل تنظیم در حالت نشسته و خوابیده و چرخ‌های روان با کمک‌فنر نرم، حرکت آرامی برای نوزاد فراهم می‌کنند. (مشخصات، قیمت و موجودی نمونه هستند.)',
    variants: [
      {
        id: 'ella-sand-std',
        label: 'شنی گرم · نسخه کابین‌سایز',
        colorName: 'شنی گرم',
        colorHex: '#c8ab89',
        optionGroupLabel: 'مدل و سری',
        optionValue: 'تاشو تک‌دست · فریم مشکی مات',
        price: 12800000,
        originalPrice: 14500000,
        stock: 6,
        image: ellaStrollerImg,
      },
      {
        id: 'ella-stone-std',
        label: 'طوسی سنگی · نسخه کابین‌سایز',
        colorName: 'طوسی سنگی',
        colorHex: '#7e848c',
        optionGroupLabel: 'مدل و سری',
        optionValue: 'تاشو تک‌دست · فریم مشکی مات',
        price: 12800000,
        stock: 4,
        image: ellaStrollerImg,
      },
    ],
    specs: [
      { label: 'برند', value: 'اِلا (Ella)' },
      { label: 'جنس بدنه', value: 'فریم آلومینیومی سبک (اطلاعات نمونه)' },
      { label: 'سیستم ایمنی', value: 'کمربند ۵ نقطه‌ای و گارد جلو با روکش نرم' },
      { label: 'تنظیم پشتی', value: 'چندحالته از حالت نشسته تا خواب کامل' },
      { label: 'رده سنی پیشنهادی', value: 'بدوتولد تا حدود ۳ سال (حداکثر ۱۵ کیلوگرم در نمونه)' },
    ],
    faqs: [
      {
        question: 'آیا جمع‌شدن کالسکه با یک دست انجام می‌شود؟',
        answer: 'در طراحی این مدل نمونه، مکانیزم جمع‌شدن سریع روی دسته اصلی تعبیه شده است.',
      },
      {
        question: 'آیا پارچه سایبان قابل شست‌وشو است؟',
        answer: 'روکش بخش‌های پارچه‌ای را می‌توان با دستمال مرطوب و شوینده ملایم تمیز کرد.',
      },
    ],
  },
  {
    id: 'nini-feeding-bottle-set',
    title: 'ست شیشه‌شیر ضدنفخ و پیش‌بند سیلیکونی اِلا',
    englishModel: 'Ella Anti-Colic Feeding Set',
    brandName: 'Ella',
    categoryId: 'feeding',
    categoryLabel: 'تغذیه و شیردهی',
    image: feedingSetImg,
    gallery: [feedingSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شیشه‌شیر ارگونومیک با سرشیشه سیلیکونی نرم، پیش‌بند جیب‌دار و قاشق دسته چوبی کودک.',
    fullDescription:
      'ست تغذیه برند اِلا ترکیبی کاربردی از شیشه‌شیر مدرج با طراحی ضدنفخ و لوازم غذای کمکی از سیلیکون فودگرید است. درجه‌بندی خوانای روی بدنه و وزن سبک آن تغذیه روزانه نوزاد را راحت‌تر می‌کند. (اطلاعات و موجودی نمونه هستند.)',
    variants: [
      {
        id: 'feed-sage-150',
        label: 'سبز پاستلی · ۱۵۰ میلی‌لیتر',
        colorName: 'سبز پاستلی',
        colorHex: '#a3b8a6',
        optionGroupLabel: 'حجم و رده سنی',
        optionValue: '۱۵۰ میلی‌لیتر · ۰ تا ۳ ماه',
        price: 940000,
        originalPrice: 1120000,
        stock: 15,
        image: feedingSetImg,
      },
      {
        id: 'feed-sage-260',
        label: 'سبز پاستلی · ۲۶۰ میلی‌لیتر',
        colorName: 'سبز پاستلی',
        colorHex: '#849f88',
        optionGroupLabel: 'حجم و رده سنی',
        optionValue: '۲۶۰ میلی‌لیتر · +۳ ماه',
        price: 1080000,
        stock: 11,
        image: feedingSetImg,
      },
    ],
    specs: [
      { label: 'برند', value: 'اِلا (Ella)' },
      { label: 'متریال', value: 'بدنه فاقد BPA و سیلیکون نرم فودگرید (نمونه)' },
      { label: 'اقلام همراه', value: 'شیشه‌شیر ضدنفخ، پیش‌بند سیلیکونی و قاشق سرنرم' },
      { label: 'شست‌وشو و استریل', value: 'مقاوم در برابر آب جوش و شست‌وشوی مکرر' },
    ],
    faqs: [
      {
        question: 'چه تفاوتی بین سایز ۱۵۰ و ۲۶۰ میلی‌لیتر وجود دارد؟',
        answer: 'سایز ۱۵۰ میلی‌لیتر با جریان آرام برای نوزادان ۰ تا ۳ ماه و سایز ۲۶۰ میلی‌لیتر برای ماه‌های بالاتر طراحی شده است.',
      },
    ],
  },
  {
    id: 'nini-bath-care-kit',
    title: 'پک بهداشت حمام، حوله کلاه‌دار و برس نوزاد مامس کیوتی',
    englishModel: 'Moms Cutie Bath & Care Kit',
    brandName: 'Moms Cutie',
    categoryId: 'hygiene',
    categoryLabel: 'بهداشت و حمام',
    image: bathCareImg,
    gallery: [bathCareImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شامپو و لوسیون ملایم، حوله کلاه‌دار گوش‌دار پنبه‌ای و برس چوبی با الیاف فوق‌نرم.',
    fullDescription:
      'ست کامل حمام و مراقبت روزانه مامس کیوتی برای مراقبت از پوست و موی ظریف نوزادان گردآوری شده است. حوله پنبه‌ای جذب آب بالایی دارد و برس چوبی لطیف، پوست سر نوزاد را به‌آرامی شانه می‌زند. (اطلاعات و قیمت نمونه هستند.)',
    variants: [
      {
        id: 'bath-kit-std',
        label: 'پک استاندارد · بطری ۲۵۰ میلی‌لیتری',
        colorName: 'کرم طبیعی',
        colorHex: '#dfd6c5',
        optionGroupLabel: 'نوع بسته و حجم',
        optionValue: '۲۵۰ میل شامپو + لوسیون + حوله و برس',
        price: 1890000,
        originalPrice: 2200000,
        stock: 8,
        image: bathCareImg,
      },
      {
        id: 'bath-kit-plus',
        label: 'پک اقتصادی · بطری ۴۰۰ میلی‌لیتری',
        colorName: 'کرم و چوب طبیعی',
        colorHex: '#c6b196',
        optionGroupLabel: 'نوع بسته و حجم',
        optionValue: '۴۰۰ میل شامپو + لوسیون + حوله و برس',
        price: 2290000,
        stock: 5,
        image: bathCareImg,
      },
    ],
    specs: [
      { label: 'برند', value: 'مامس کیوتی (Moms Cutie)' },
      { label: 'فرمولاسیون نمونه', value: 'ملایم و سازگار با پوست حساس نوزاد' },
      { label: 'حوله همراه', value: 'حوله کلاه‌دار ۱۰۰٪ نخ پنبه با بافت نرم' },
      { label: 'ابزار مراقبت', value: 'برس موی نرم با دسته چوب طبیعی' },
    ],
    faqs: [
      {
        question: 'آیا برس داخل بسته برای نوزادان بدوتولد مناسب است؟',
        answer: 'بله، الیاف بسیار لطیف برس بدون ایجاد خراش روی پوست سر نرم نوزاد استفاده می‌شود.',
      },
    ],
  },
  {
    id: 'ella-diaper-backpack',
    title: 'کوله‌پشتی لوازم نوزاد اِلا مدل Quilted Mom',
    englishModel: 'Ella Quilted Diaper Bag',
    brandName: 'Ella',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: diaperBagImg,
    gallery: [diaperBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کوله مادر و کودک جادار با دوخت لوزی، جیب عایق شیشه‌شیر، بند اتصال کالسکه و پد تعویض.',
    fullDescription:
      'کیف کوله‌ای اِلا با تقسیم‌بندی دقیق فضای داخلی کمک می‌کند پوشک، لباس اضافه، شیشه‌شیر و دستمال مرطوب همیشه منظم و در دسترس باشند. پارچه مقاوم در برابر رطوبت و بندهای ارگونومیک برای پیاده‌روی و سفر مناسب است. (مشخصات و قیمت نمونه هستند.)',
    variants: [
      {
        id: 'bag-taupe',
        label: 'بژ خاکی · به همراه پد تعویض',
        colorName: 'بژ خاکی',
        colorHex: '#a5937e',
        optionGroupLabel: 'ابعاد و امکانات',
        optionValue: '۳۲×۴۲ سانتی‌متر · ۱۶ لیتری',
        price: 2650000,
        originalPrice: 3100000,
        stock: 10,
        image: diaperBagImg,
      },
      {
        id: 'bag-mist',
        label: 'طوسی ملایم · به همراه پد تعویض',
        colorName: 'طوسی ملایم',
        colorHex: '#949ca8',
        optionGroupLabel: 'ابعاد و امکانات',
        optionValue: '۳۲×۴۲ سانتی‌متر · ۱۶ لیتری',
        price: 2650000,
        stock: 7,
        image: diaperBagImg,
      },
    ],
    specs: [
      { label: 'برند', value: 'اِلا (Ella)' },
      { label: 'جنس رویه', value: 'پارچه ضدآب سبک با دوخت لوزی (اطلاعات نمونه)' },
      { label: 'محفظه ویژه', value: 'جیب عایق حرارتی بطری + جیب دستمال مرطوب' },
      { label: 'اقلام همراه', value: 'زیرانداز تعویض تاشو و قلاب اتصال به کالسکه' },
    ],
    faqs: [
      {
        question: 'آیا کیف روی دسته کالسکه نصب می‌شود؟',
        answer: 'بله، بندهای مخصوص اتصال به دسته کالسکه در طرفین کیف تعبیه شده است.',
      },
    ],
  },
  {
    id: 'ella-ergonomic-carrier',
    title: 'آغوشی ارگونومیک تنفس‌پذیر اِلا مدل AirMesh',
    englishModel: 'Ella AirMesh Carrier',
    brandName: 'Ella',
    categoryId: 'gear',
    categoryLabel: 'کالسکه و تجهیزات',
    image: babyCarrierSvg,
    gallery: [babyCarrierSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'آغوشی استاندارد با پنل مش تهویه‌دار، محافظ گردن نوزاد و کمربند پهن کاهنده فشار کمر.',
    fullDescription:
      'آغوشی AirMesh برند اِلا وضعیت طبیعی پاهای نوزاد را به‌شکل ارگونومیک حفظ می‌کند و وزن کودک را به‌صورت متعادل روی شانه‌ها و کمر والدین پخش می‌کند. (اطلاعات و موجودی نمونه هستند.)',
    variants: [
      {
        id: 'car-sage',
        label: 'سبز خزه‌ای · قابلیت استفاده تا ۱۵ کیلوگرم',
        colorName: 'سبز خزه‌ای',
        colorHex: '#738a85',
        optionGroupLabel: 'رده وزنی',
        optionValue: '۳.۵ تا ۱۵ کیلوگرم (۲ حالته)',
        price: 2450000,
        originalPrice: 2790000,
        stock: 7,
        image: babyCarrierSvg,
      },
      {
        id: 'car-navy',
        label: 'سرمه‌ای دودی · قابلیت استفاده تا ۱۵ کیلوگرم',
        colorName: 'سرمه‌ای دودی',
        colorHex: '#3f4f6b',
        optionGroupLabel: 'رده وزنی',
        optionValue: '۳.۵ تا ۱۵ کیلوگرم (۲ حالته)',
        price: 2450000,
        stock: 4,
        image: babyCarrierSvg,
      },
    ],
    specs: [
      { label: 'برند', value: 'اِلا (Ella)' },
      { label: 'پنل میانی', value: 'پارچه توری تنفس‌پذیر ضدتعریق (نمونه)' },
      { label: 'حالت‌های حمل', value: 'رو به والدین و پشت به والدین' },
      { label: 'رده وزنی', value: '۳.۵ تا ۱۵ کیلوگرم' },
    ],
    faqs: [
      {
        question: 'از چه سنی می‌توان از این آغوشی استفاده کرد؟',
        answer: 'با بستن محافظ سر و گردن، در مشخصات نمونه از حدود ۳.۵ کیلوگرم قابل استفاده است.',
      },
    ],
  },
  {
    id: 'moms-cutie-swaddle-set',
    title: 'ست قنداق فرنگی کلاه‌دار و پتو بافت مامس کیوتی',
    englishModel: 'Moms Cutie Swaddle & Blanket',
    brandName: 'Moms Cutie',
    categoryId: 'layette',
    categoryLabel: 'ست سیسمونی و خواب',
    image: swaddleBlanketSvg,
    gallery: [swaddleBlanketSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'قنداق فرنگی کلاه‌دار با طرح عروسکی لطیف همراه با پتو بافت دورو برای خواب آرام نوزاد.',
    fullDescription:
      'ست خواب و بیرون‌بر مامس کیوتی گرمای متعادل و حس امنیت آغوش مادر را برای نوزاد تداعی می‌کند و برای خروج از بیمارستان و گردش‌های بهاری و پاییزی انتخابی زیبا و کاربردی است. (اطلاعات نمونه هستند.)',
    variants: [
      {
        id: 'swaddle-cream',
        label: 'کرم شیری · ۸۰×۸۰ سانتی‌متر',
        colorName: 'کرم شیری',
        colorHex: '#f2e2ce',
        optionGroupLabel: 'ابعاد',
        optionValue: '۸۰×۸۰ سانتی‌متر · ۰ تا ۶ ماه',
        price: 1350000,
        originalPrice: 1580000,
        stock: 14,
        image: swaddleBlanketSvg,
      },
      {
        id: 'swaddle-sand',
        label: 'خاکی ملایم · ۸۰×۸۰ سانتی‌متر',
        colorName: 'خاکی ملایم',
        colorHex: '#d5c1a8',
        optionGroupLabel: 'ابعاد',
        optionValue: '۸۰×۸۰ سانتی‌متر · ۰ تا ۶ ماه',
        price: 1350000,
        stock: 6,
        image: swaddleBlanketSvg,
      },
    ],
    specs: [
      { label: 'برند', value: 'مامس کیوتی (Moms Cutie)' },
      { label: 'جنس رویه و آستر', value: 'نخ پنبه و بافت لطیف ضدپرز (نمونه)' },
      { label: 'ابعاد پتو', value: '۸۰ × ۸۰ سانتی‌متر' },
      { label: 'کاربرد', value: 'قنداق فرنگی، دورپیچ بیمارستانی و روانداز کالسکه' },
    ],
    faqs: [],
  },
  {
    id: 'moms-cutie-crib-nest',
    title: 'آشیانه خواب و تشک گارددار نوزاد مامس کیوتی',
    englishModel: 'Moms Cutie Baby Nest',
    brandName: 'Moms Cutie',
    categoryId: 'layette',
    categoryLabel: 'ست سیسمونی و خواب',
    image: cribNestSvg,
    gallery: [cribNestSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'تشک گارددار با دیواره نرم محافظ، بالش ابر شکل و روکش زیپ‌دار قابل شست‌وشو.',
    fullDescription:
      'آشیانه خواب مامس کیوتی فضای امن و محدودی برای استراحت نوزاد کنار والدین یا داخل تخت کودک ایجاد می‌کند و با بند پایینی متناسب با قد نوزاد تنظیم می‌شود. (اطلاعات نمونه هستند.)',
    variants: [
      {
        id: 'nest-ivory',
        label: 'کرم نباتی · ۵۵×۹۰ سانتی‌متر',
        colorName: 'کرم نباتی',
        colorHex: '#ece4d8',
        optionGroupLabel: 'ابعاد تشک',
        optionValue: '۵۵×۹۰ سانتی‌متر · ۰ تا ۸ ماه',
        price: 2150000,
        stock: 9,
        image: cribNestSvg,
      },
      {
        id: 'nest-cloud',
        label: 'طوسی ابر · ۵۵×۹۰ سانتی‌متر',
        colorName: 'طوسی ابر',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'ابعاد تشک',
        optionValue: '۵۵×۹۰ سانتی‌متر · ۰ تا ۸ ماه',
        price: 2150000,
        stock: 5,
        image: cribNestSvg,
      },
    ],
    specs: [
      { label: 'برند', value: 'مامس کیوتی (Moms Cutie)' },
      { label: 'ابعاد خارجی', value: '۵۵ × ۹۰ سانتی‌متر (اطلاعات نمونه)' },
      { label: 'روکش', value: 'پارچه نخی با زیپ مخفی جهت شست‌وشوی آسان' },
      { label: 'اقلام همراه', value: 'تشک گارددار و بالش طبی ابر' },
    ],
    faqs: [
      {
        question: 'آیا روکش تشک گارددار جدا می‌شود؟',
        answer: 'بله، زیپ تعبیه‌شده امکان جداسازی روکش برای شست‌وشو را فراهم می‌کند.',
      },
    ],
  },
  {
    id: 'ella-pacifier-teether',
    title: 'ست پستانک ارتودنسی، بند چوبی و دندان‌گیر ستاره‌ای اِلا',
    englishModel: 'Ella Pacifier & Teether',
    brandName: 'Ella',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: pacifierClipSvg,
    gallery: [pacifierClipSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'پستانک سیلیکونی نرم با بند مهره‌ای و گیره چوبی به همراه دندان‌گیر ستاره‌ای بدون BPA.',
    fullDescription:
      'این مجموعه اکسسوری برند اِلا با طراحی ارتودنسی برای فرم‌گیری صحیح فک نوزاد و تسکین خارش لثه در دوران دندان‌درآوردن تهیه شده است. بند چوبی مانع افتادن پستانک روی زمین می‌شود. (اطلاعات نمونه هستند.)',
    variants: [
      {
        id: 'pac-coral-06',
        label: 'گلبهی و سبز پاستلی · ۰ تا ۶ ماه',
        colorName: 'گلبهی و سبز پاستلی',
        colorHex: '#e5987e',
        optionGroupLabel: 'رده سنی',
        optionValue: '۰ تا ۶ ماه',
        price: 540000,
        originalPrice: 640000,
        stock: 20,
        image: pacifierClipSvg,
      },
      {
        id: 'pac-sand-618',
        label: 'خاکی و کرم · ۶ تا ۱۸ ماه',
        colorName: 'خاکی و کرم',
        colorHex: '#d4a373',
        optionGroupLabel: 'رده سنی',
        optionValue: '۶ تا ۱۸ ماه',
        price: 560000,
        stock: 14,
        image: pacifierClipSvg,
      },
    ],
    specs: [
      { label: 'برند', value: 'اِلا (Ella)' },
      { label: 'جنس سری و دندان‌گیر', value: 'سیلیکون نرم فاقد مواد مضر (نمونه)' },
      { label: 'بند نگهدارنده', value: 'گیره چوبی و مهره‌های سیلیکونی' },
    ],
    faqs: [],
  },
  {
    id: 'moms-cutie-mealtime-bib',
    title: 'ست پیش‌بند جیب‌دار سیلیکونی و قاشق چوبی مامس کیوتی',
    englishModel: 'Moms Cutie Mealtime Bib',
    brandName: 'Moms Cutie',
    categoryId: 'feeding',
    categoryLabel: 'تغذیه و شیردهی',
    image: feedingSetImg,
    gallery: [feedingSetImg],
    hasVariants: false,
    shortDescription:
      'پیش‌بند نرم با جیب جمع‌آوری غذا و بند قابل تنظیم چهارحالته همراه با قاشق تغذیه.',
    fullDescription:
      'پیش‌بند سیلیکونی مامس کیوتی سبک، انعطاف‌پذیر و قابل شست‌وشوی فوری زیر آب است تا لباس نوزاد هنگام خوردن پوره و غذای کمکی کاملاً تمیز بماند. (اطلاعات و موجودی نمونه هستند.)',
    variants: [
      {
        id: 'bib-sage-std',
        label: 'سبز پاستلی · سایز قابل تنظیم',
        colorName: 'سبز پاستلی',
        colorHex: '#a3b8a6',
        optionGroupLabel: 'مشخصات',
        optionValue: 'تک‌سایز ۴ دکمه · +۴ ماه',
        price: 490000,
        originalPrice: 580000,
        stock: 22,
        image: feedingSetImg,
      },
    ],
    specs: [
      { label: 'برند', value: 'مامس کیوتی (Moms Cutie)' },
      { label: 'تنظیم دور گردن', value: '۴ درجه دکمه‌دار نرم' },
      { label: 'نگهداری', value: 'شست‌وشوی آسان با آب گرم یا ماشین ظرف‌شویی' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}

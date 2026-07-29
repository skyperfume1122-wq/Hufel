// ============================================================
// Hüfel Multi-Language Translation System
// فارسی (FA) · English (EN) · العربية (AR) · 中文 (ZH)
// ============================================================

export type LangCode = 'en' | 'fa' | 'ar' | 'zh';

export interface TranslationValue {
  en: string;
  fa: string;
  ar: string;
  zh: string;
}

export const LANG_CONFIG: Record<LangCode, { name: string; flag: string; dir: 'ltr' | 'rtl'; font?: string }> = {
  en: { name: 'English', flag: '🇺🇸', dir: 'ltr' },
  fa: { name: 'فارسی', flag: '🇮🇷', dir: 'rtl', font: 'font-fa' },
  ar: { name: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  zh: { name: '中文', flag: '🇨🇳', dir: 'ltr' },
};

export const translations: Record<string, TranslationValue> = {
  // Brand
  'brand.name': { en: 'HÜFEL', fa: 'هوفل', ar: 'هوفل', zh: 'HÜFEL' },
  'brand.tagline': { en: 'Luxury Hardware & Architecture', fa: 'یراق‌آلات لوکس و معماری', ar: 'الأجهزة الفاخرة والهندسة المعمارية', zh: '奢华硬件与建筑' },
  'brand.description': { en: 'Premium hardware solutions for the world\'s finest interiors.', fa: 'راهکارهای یراق‌آلات ممتاز برای بهترین فضاهای داخلی جهان.', ar: 'حلول الأجهزة الممتازة لأفضل المساحات الداخلية في العالم.', zh: '为世界最精美的室内空间提供优质硬件解决方案。' },

  // Navigation
  'nav.home': { en: 'Home', fa: 'خانه', ar: 'الرئيسية', zh: '首页' },
  'nav.products': { en: 'Products', fa: 'محصولات', ar: 'المنتجات', zh: '产品' },
  'nav.collections': { en: 'Collections', fa: 'کالکشن‌ها', ar: 'المجموعات', zh: '系列' },
  'nav.projects': { en: 'Projects', fa: 'پروژه‌ها', ar: 'المشاريع', zh: '项目' },
  'nav.inspiration': { en: 'Inspiration', fa: 'الهام', ar: 'إلهام', zh: '灵感' },
  'nav.brands': { en: 'Brands', fa: 'برندها', ar: 'العلامات التجارية', zh: '品牌' },
  'nav.downloads': { en: 'Downloads', fa: 'دانلودها', ar: 'التحميلات', zh: '下载' },
  'nav.about': { en: 'About', fa: 'درباره ما', ar: 'حول', zh: '关于' },
  'nav.contact': { en: 'Contact', fa: 'تماس', ar: 'اتصال', zh: '联系' },
  'nav.blog': { en: 'Blog', fa: 'وبلاگ', ar: 'المدونة', zh: '博客' },
  'nav.representatives': { en: 'Representatives', fa: 'نمایندگان', ar: 'الممثلين', zh: '代表处' },

  // Hero
  'hero.title': { en: 'Crafted for\nExcellence', fa: 'ساخته شده برای\nبرتری', ar: 'مصنوع لـ\nالتميز', zh: '为卓越\n而生' },
  'hero.subtitle': { en: 'Luxury Hardware & Architecture', fa: 'یراق‌آلات لوکس و معماری', ar: 'الأجهزة الفاخرة والهندسة المعمارية', zh: '奢华硬件与建筑' },
  'hero.description': { en: 'Where precision engineering meets timeless design. Discover the world\'s finest hardware solutions.', fa: 'جایی که مهندسی دقیق با طراحی بی‌زمان روبرو می‌شود.', ar: 'حيث تلتقي الهندسة الدقيقة مع التصميم الخالد.', zh: '精密工程与永恒设计的交汇之处。' },
  'hero.cta': { en: 'Explore Collection', fa: 'مشاهده محصولات', ar: 'استكشاف المجموعة', zh: '探索系列' },
  'hero.download': { en: 'Download Catalog', fa: 'دانلود کاتالوگ', ar: 'تحميل الكتالوج', zh: '下载目录' },
  'hero.scroll': { en: 'Scroll', fa: 'اسکرول', ar: 'تمرير', zh: '滚动' },

  // Common
  'common.new': { en: 'New', fa: 'جدید', ar: 'جديد', zh: '新品' },
  'common.bestseller': { en: 'Best Seller', fa: 'پرفروش', ar: 'الأكثر مبيعاً', zh: '畅销' },
  'common.featured': { en: 'Featured', fa: 'ویژه', ar: 'مميز', zh: '精选' },
  'common.viewAll': { en: 'View All', fa: 'مشاهده همه', ar: 'عرض الكل', zh: '查看全部' },
  'common.loadMore': { en: 'Load More', fa: 'بارگذاری بیشتر', ar: 'تحميل المزيد', zh: '加载更多' },
  'common.search': { en: 'Search', fa: 'جستجو', ar: 'بحث', zh: '搜索' },
  'common.filter': { en: 'Filter', fa: 'فیلتر', ar: 'تصفية', zh: '筛选' },
  'common.sort': { en: 'Sort', fa: 'مرتب‌سازی', ar: 'ترتيب', zh: '排序' },
  'common.share': { en: 'Share', fa: 'اشتراک‌گذاری', ar: 'مشاركة', zh: '分享' },
  'common.print': { en: 'Print', fa: 'چاپ', ar: 'طباعة', zh: '打印' },
  'common.download': { en: 'Download', fa: 'دانلود', ar: 'تحميل', zh: '下载' },
  'common.readMore': { en: 'Read More', fa: 'ادامه مطلب', ar: 'اقرأ المزيد', zh: '阅读更多' },
  'common.learnMore': { en: 'Learn More', fa: 'بیشتر بدانید', ar: 'اعرف المزيد', zh: '了解更多' },
  'common.sendMessage': { en: 'Send Message', fa: 'ارسال پیام', ar: 'إرسال رسالة', zh: '发送消息' },
  'common.subscribe': { en: 'Subscribe', fa: 'عضویت', ar: 'اشتراك', zh: '订阅' },
  'common.contactUs': { en: 'Contact Us', fa: 'تماس با ما', ar: 'اتصل بنا', zh: '联系我们' },
  'common.products': { en: 'Products', fa: 'محصولات', ar: 'المنتجات', zh: '产品' },

  // Categories
  'categories.title': { en: 'Product Categories', fa: 'دسته‌بندی محصولات', ar: 'تصنيفات المنتجات', zh: '产品分类' },
  'categories.subtitle': { en: 'Comprehensive Solutions', fa: 'راهکارهای جامع', ar: 'حلول شاملة', zh: '全面解决方案' },

  // About
  'about.title': { en: 'About Hüfel', fa: 'درباره هوفل', ar: 'حول هوفل', zh: '关于HÜFEL' },
  'about.ourStory': { en: 'Our Story', fa: 'داستان ما', ar: 'قصتنا', zh: '我们的故事' },
  'about.values': { en: 'Our Values', fa: 'ارزش‌های ما', ar: 'قيمنا', zh: '我们的价值观' },

  // Contact
  'contact.title': { en: 'Get in Touch', fa: 'ارتباط با ما', ar: 'تواصل معنا', zh: '联系我们' },
  'contact.form.name': { en: 'Full Name', fa: 'نام و نام خانوادگی', ar: 'الاسم الكامل', zh: '全名' },
  'contact.form.email': { en: 'Email', fa: 'ایمیل', ar: 'البريد الإلكتروني', zh: '邮箱' },
  'contact.form.phone': { en: 'Phone', fa: 'تلفن', ar: 'الهاتف', zh: '电话' },
  'contact.form.message': { en: 'Message', fa: 'پیام', ar: 'الرسالة', zh: '消息' },
  'contact.form.subject': { en: 'Subject', fa: 'موضوع', ar: 'الموضوع', zh: '主题' },
  'contact.form.submit': { en: 'Send Message', fa: 'ارسال پیام', ar: 'إرسال', zh: '发送' },

  // Footer
  'footer.newsletter': { en: 'Stay Inspired', fa: 'با ما همراه باشید', ar: 'ابقَ ملهمًا', zh: '保持灵感' },
  'footer.newsletterPlaceholder': { en: 'Enter your email address', fa: 'ایمیل خود را وارد کنید', ar: 'أدخل بريدك الإلكتروني', zh: '输入您的邮箱' },
  'footer.quickLinks': { en: 'Quick Links', fa: 'لینک‌های سریع', ar: 'روابط سريعة', zh: '快速链接' },
  'footer.contact': { en: 'Contact', fa: 'تماس', ar: 'اتصال', zh: '联系' },
  'footer.rights': { en: 'All rights reserved.', fa: 'تمامی حقوق محفوظ است.', ar: 'جميع الحقوق محفوظة.', zh: '版权所有。' },

  // Blog
  'blog.title': { en: 'Our Blog', fa: 'وبلاگ ما', ar: 'مدونتنا', zh: '我们的博客' },
  'blog.subtitle': { en: 'Inspiration & Insights', fa: 'الهام و insights', ar: 'إلهام ورؤى', zh: '灵感与见解' },

  // FAQ
  'faq.title': { en: 'Frequently Asked Questions', fa: 'سوالات متداول', ar: 'الأسئلة الشائعة', zh: '常见问题' },
  'faq.search': { en: 'Search FAQs...', fa: 'جستجوی سوالات...', ar: 'ابحث في الأسئلة...', zh: '搜索常见问题...' },

  // Projects
  'projects.title': { en: 'Featured Projects', fa: 'پروژه‌های برگزیده', ar: 'المشاريع المميزة', zh: '精选项目' },
  'projects.subtitle': { en: 'Portfolio', fa: 'نمونه کارها', ar: 'المحفظة', zh: '作品集' },

  // Downloads
  'downloads.title': { en: 'Download Center', fa: 'مرکز دانلود', ar: 'مركز التحميل', zh: '下载中心' },
  'downloads.subtitle': { en: 'Resources', fa: 'منابع', ar: 'الموارد', zh: '资源' },

  // Representatives
  'reps.title': { en: 'Find a Representative', fa: 'یافتن نماینده', ar: 'ابحث عن ممثل', zh: '寻找代表处' },
  'reps.search': { en: 'Search by city or name...', fa: 'جستجو بر اساس شهر یا نام...', ar: 'ابحث حسب المدينة أو الاسم...', zh: '按城市或名称搜索...' },

  // Wishlist
  'wishlist.title': { en: 'My Wishlist', fa: 'علاقه‌مندی‌ها', ar: 'قائمة الرغبات', zh: '收藏列表' },
  'wishlist.empty': { en: 'Your wishlist is empty', fa: 'لیست علاقه‌مندی‌ها خالی است', ar: 'قائمة الرغبات فارغة', zh: '您的收藏列表为空' },

  // Compare
  'compare.title': { en: 'Compare Products', fa: 'مقایسه محصولات', ar: 'مقارنة المنتجات', zh: '产品比较' },
  'compare.empty': { en: 'No products to compare', fa: 'محصولی برای مقایسه وجود ندارد', ar: 'لا توجد منتجات للمقارنة', zh: '没有可比较的产品' },
};

export function t(key: string, lang: LangCode = 'en'): string {
  const translation = translations[key];
  if (!translation) return key;
  return translation[lang] || translation.en;
}

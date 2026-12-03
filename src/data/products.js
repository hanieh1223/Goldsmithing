export const products = [
  { id: 1, title: "انگشتر جواهر کد ۱۸۵۰", price: 46850000, category: "انگشتر", image: "/images/mahsoljpg.jpg", badge: "پیشنهاد ویژه", description: "انگشتری ظریف با طراحی چشم‌نواز و پرداخت دقیق؛ انتخابی ماندگار برای لحظه‌های خاص." },
  { id: 2, title: "انگشتر جواهر کد ۱۸۰", price: 4750000, category: "انگشتر", image: "/images/mahsol1.jpg", description: "طراحی مینیمال و خوش‌تراش با جلوه‌ای کلاسیک." },
  { id: 3, title: "انگشتر جواهر کد ۱۸۱", price: 4750000, category: "انگشتر", image: "/images/mahsol2.jpg", description: "ترکیبی از ظرافت و سادگی برای استفاده روزمره." },
  { id: 4, title: "نیم‌ست طلای روژین", price: 12800000, category: "نیم ست", image: "/images/mahsol1_box3.jpg", description: "نیم‌ستی هماهنگ با خطوطی ظریف و جلوه‌ای زنانه." },
  { id: 5, title: "گوشواره طلای ظریف", price: 6900000, category: "گوشواره", image: "/images/mahsol2_box3.jpg", description: "گوشواره‌ای سبک و خوش‌فرم برای استایل روزانه." },
  { id: 6, title: "دستبند طلای کلاسیک", price: 8900000, category: "دستبند", image: "/images/mahsol3_box3.jpg", description: "دستبندی با طراحی ماندگار و جزئیات دقیق." },
  { id: 7, title: "حلقه ست", price: 15200000, category: "حلقه", image: "/images/mahsol4_box3.jpg", description: "حلقه‌ای ساده و شیک برای ثبت خاطره‌های ماندگار." }
];
export const categories = [
  { title: "سرویس", image: "/images/cervis.jpg" },
  { title: "نیم ست", image: "/images/nimset.jpg" },
  { title: "دستبند", image: "/images/dastband.jpg" },
  { title: "حلقه", image: "/images/halghe.jpg" },
  { title: "انگشتر", image: "/images/angoshtar.jpg" }
];
export const money = value => new Intl.NumberFormat("fa-IR").format(value) + " تومان";
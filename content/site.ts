/* بيانات الموقع الأساسية. عدّل هنا فقط. */

export const site = {
  name: "امتزاج",
  nameAr: "امتزاج",
  nameLatin: "Imtizag",
  url: "https://ammar-muslim.github.io/imtizag",
  tagline: "نفهم أعمالك. نبني حلولك. ونساعدك على التطور.",
  taglineShort: "شركة تقنية تبني مواقع ومتاجر وتطبيقات ويب",
  description:
    "امتزاج شركة تقنية تبني مواقع ومتاجر وتطبيقات ويب للشركات في السعودية والإمارات. نبدأ بفهم النشاط وتحديد الاحتياج، ثم نبني الحل المناسب ونختبره ونسلّمه.",
  market: "السعودية والإمارات",
  whatsapp: "201029167957",
  email: "ammarsbus@gmail.com",
  phone: "+201029167957",
  /** ساعات العمل أو وعد بمدة رد: مش محددة، فمفيش رقم مخترع على الموقع. */
  replyNote: "هنرد عليك في أقرب وقت.",
} as const;

export const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "السلام عليكم، شفت موقع امتزاج وحابب أعرف أكتر."
)}`;

export const nav = [
  { href: "/services", label: "الخدمات" },
  { href: "/#projects", label: "مشاريع منشورة" },
  { href: "/demos", label: "مشاريع جاهزة" },
  { href: "/pricing", label: "الأسعار" },
  { href: "/process", label: "طريقة العمل" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل" },
] as const;

/** مسار الصور بيختلف وقت النشر على GitHub Pages. */
export const assetBase = process.env.GH_PAGES ? "/imtizag" : "";
export const asset = (file: string) => `${assetBase}/assets/${file}`;

const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
/** أرقام عربية للعدّ في النصوص (الأسعار والتليفونات بتفضل لاتيني). */
export const arNum = (n: number) =>
  String(n).replace(/[0-9]/g, (d) => arabicDigits[Number(d)]);

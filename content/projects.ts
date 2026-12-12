import { asset } from "./site";

export type Project = {
  slug: string;
  name: string;
  sector: string;
  summary: string;
  image: string;
  imageAlt: string;
  url: string;
};

/* المشاريع اللي اتبنت واتنشرت بس. صورها في public/assets/projects/ بمقاس 1200×750.
   مفيش أرقام ولا نتائج من غير بيانات، ومفيش كلمة «عميل» هنا: دي شغل شخصي منشور. */
export const projects: Project[] = [
  {
    slug: "madar",
    name: "مدار للإلكترونيات",
    sector: "تجزئة",
    summary: "متجر إلكترونيات عربي كامل: أقسام، بحث، سلة، ولوحة إدارة. مبني بـ Next.js.",
    image: asset("projects/madar.webp"),
    imageAlt:
      "لقطة من الصفحة الرئيسية لمتجر مدار للإلكترونيات: شريط بحث وقائمة أقسام وبانر أجهزة منزلية",
    url: "https://the-store-woad.vercel.app",
  },
  {
    slug: "taqwa",
    name: "تقوى",
    sector: "محتوى وتطبيق ويب",
    summary: "موقع إسلامي كامل: مواقيت صلاة، كتب ومقالات، مسار للعلم، ووضع ليلي.",
    image: asset("projects/taqwa.webp"),
    imageAlt: "لقطة من الصفحة الرئيسية لموقع تقوى: مواقيت الصلاة وقائمة الأقسام",
    url: "https://taqwa-zgvn.vercel.app",
  },
  {
    slug: "portfolio",
    name: "الموقع الشخصي",
    sector: "أعمال شخصية",
    summary: "صفحة شخصية بالإنجليزي: تقديم وأعمال وتواصل، بتصميم داكن.",
    image: asset("projects/portfolio.webp"),
    imageAlt: "لقطة من الصفحة الرئيسية للموقع الشخصي: الاسم والمسمى وزرّا الأعمال والتواصل",
    url: "https://ammar-portfolio-rho-nine.vercel.app",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "أوبير كود | حلول رقمية للشركات",
  description:
    "أوبير كود شركة تقنية تبني مواقع الشركات والمتاجر وتطبيقات الويب، وتصلّح المواقع القائمة. نبدأ بفهم احتياجك قبل أي تصميم.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={plexArabic.variable}>
      <body className="min-h-screen bg-ink text-chalk antialiased">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "СТО U.CAR.ZT у Житомирі — Ремонт авто, BMW Service, Кондиціонери, Діагностика",
  description:
    "Автосервіс U.CAR.ZT у Житомирі (вул. Танкістів, 1). Профільна експертиза BMW та ремонт усіх марок авто: ГРМ, двигуни, АКПП, ходова, комп’ютерна діагностика, заправка кондиціонерів TEXA. Рейтинг 4.6 ★. Запис: +38 (098) 488-90-00.",
  openGraph: {
    title: "СТО U.CAR.ZT — Автосервіс у Житомирі",
    description:
      "Прозорий ремонт із фото- та відеозвітом у месенджер. Експертиза BMW, ТО, заправка кондиціонерів TEXA, діагностика.",
    locale: "uk_UA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className={`${manrope.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-[#07090b] text-[#f4f7f5]">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Manrope, Oswald } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title: "СТО U.CAR.ZT — Автосервіс у Житомирі | Чесний ремонт та BMW Service",
  description:
    "Надійний автосервіс у Житомирі (вул. Танкістів, 1, Крошня). Ремонт авто, ГРМ, ходова, планове ТО, комп’ютерна діагностика та заправка кондиціонерів TEXA. Рейтинг 4.6 ★.",
  openGraph: {
    title: "СТО U.CAR.ZT — Автосервіс у Житомирі",
    description:
      "Чесний ремонт авто з фотозвітом у месенджер. Експертиза BMW та сервіс усіх марок.",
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
    <html lang="uk" className={`${manrope.variable} ${oswald.variable}`}>
      <body className="font-sans antialiased bg-[#eae3cb] text-[#1f2617]">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Manrope, Montserrat } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "СТО U.CAR.ZT — Автосервіс BMW та мультибренд у Житомирі",
  description:
    "Автосервіс U.CAR.ZT у Житомирі (вул. Танкістів, 1, р-н Крошня). Комп’ютерна діагностика, ГРМ, АКПП ZF, ходова та заправка кондиціонерів TEXA 710R. Запис з 09:00.",
  openGraph: {
    title: "СТО U.CAR.ZT — Автосервіс у Житомирі",
    description:
      "Профільний сервіс BMW та всіх марок авто у Житомирі. Запис онлайн та за телефоном +38 (098) 488-90-00.",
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
    <html lang="uk" className={`${manrope.variable} ${montserrat.variable}`}>
      <body className="font-sans antialiased bg-[#07080A] text-[#F5F6F8]">
        {children}
      </body>
    </html>
  );
}

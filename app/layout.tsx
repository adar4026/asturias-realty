import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const display = Playfair_Display({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Asturias Realty — недвижимость в Астурии, Испания",
  description:
    "Дома, квартиры и участки на побережье Коста-Верде и в горах Пикос-де-Эвропа. Овьедо, Хихон, Льянес и другие районы Астурии.",
  keywords: [
    "недвижимость Астурия",
    "Asturias property",
    "Costa Verde",
    "Oviedo",
    "Gijón",
  ],
  openGraph: {
    title: "Asturias Realty",
    description: "Недвижимость в зелёном сердце северной Испании",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { cormorant, montserrat } from "@/lib/fonts";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Allure Hostess — Premium Hostess Agency in Bucharest",
  description:
    "Allure Hostess is a premium hostess agency in Bucharest offering event hostesses, promo models, VIP hospitality, and brand ambassadors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${montserrat.variable} font-sans antialiased`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

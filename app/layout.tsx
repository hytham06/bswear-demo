import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Try the Look. — B's Wear | Amman Editorial Storefront",
  description:
    "Interactive editorial lookbook for B's Wear, Amman's contemporary streetwear and menswear label.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ibmPlexArabic.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#F7F7F5] text-[#111111] antialiased selection:bg-[#111111] selection:text-[#F7F7F5]">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";

/* Heavy condensed sans for impact headings — automotive poster aesthetic */
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

/* Neutral system font for body copy — maximum legibility */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bandenservice Gelderland | Klaar terwijl u wacht",
  description:
    "Nijmegen's snelste bandenservice. Geen afspraak, open 's avonds & op zondag. APK, 3D-uitlijnen, banden vanaf €25. RDW erkend.",
  keywords: [
    "bandenservice",
    "APK keuring",
    "3D uitlijnen",
    "Nijmegen",
    "banden wisselen",
    "RDW erkend",
    "Gelderland",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="nl"
      className={`${oswald.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-asphalt text-paper antialiased">
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono, Hurricane, Instrument_Serif } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

// Editorial serif for the project player.
const serif = Instrument_Serif({
  variable: "--font-serif-face",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const signature = Hurricane({
  variable: "--font-signature-face",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Lim Jun Hao | Frontend & Full-Stack Developer",
  description:
    "Frontend and full-stack developer in Kuala Lumpur, building web experiences for FinTech and Web3.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrains.variable} ${signature.variable} ${serif.variable} antialiased`}>
      <body suppressHydrationWarning>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

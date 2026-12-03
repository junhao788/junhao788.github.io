import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Tall, heavy display face for the tunnel walls.
const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

// Extra-wide grotesk for the small poster labels around the tunnel.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Lim Jun Hao | Frontend & Full-Stack Developer",
  description:
    "Frontend and full-stack developer in Kuala Lumpur, building web experiences for FinTech and Web3.",
};

export const viewport: Viewport = {
  themeColor: "#1b2370",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable} ${archivo.variable} antialiased`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

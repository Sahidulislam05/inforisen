import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Poetsen_One } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["500"],
});

const poetsenOne = Poetsen_One({
  variable: "--font-poetsen-one",
  subsets: ["latin"],
  weight: ["400"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

export const metadata: Metadata = {
  title: "Inforisen — World's #1 SMM Panel Services Provider",
  description:
    "4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders begin in 1 minute.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${poetsenOne.variable} ${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-bg-dark text-dark-white font-sans selection:bg-primary-orange/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}

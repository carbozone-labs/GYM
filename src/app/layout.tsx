import type { Metadata } from "next";
import { Oswald, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Demo Gym | Viman Nagar's Premier Strength & Fitness Studio",
  description:
    "Forge your strongest self at Demo Gym in Viman Nagar, Pune (Demo Plaza). 4.9★ Google rated (508+ reviews). Book your 1-day free pass today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#050507] text-white font-sans selection:bg-[#C6FF00] selection:text-black overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

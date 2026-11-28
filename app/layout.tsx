import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SakuraPetals from "@/components/SakuraPetals";
import { FavouritesProvider } from "@/context/FavouritesContext";

const editorial = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const interfaceText = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

// Default title and description. Each page adds its own title in front of
// the template, e.g. "Menu | Sakura no Ma".
export const metadata: Metadata = {
  title: {
    default: "Sakura no Ma | Japanese Restaurant",
    template: "%s | Sakura no Ma",
  },
  description:
    "Sakura no Ma is a Japanese restaurant. Browse our menu, save your favourite dishes and reserve a table online.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${editorial.variable} ${interfaceText.variable} min-h-screen`}>
        <SakuraPetals />
        {/* FavouritesProvider shares the favourites list with every page */}
        <FavouritesProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </FavouritesProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import FavouritesList from "@/components/FavouritesList";
import { menuItems } from "@/data/menu";

export const metadata: Metadata = {
  title: "Favourites",
  description: "The dishes you saved as favourites at Sakura no Ma.",
};

// Server Component page: it hands the full menu to the Client Component,
// which keeps only the dishes the visitor has hearted.
export default function FavouritesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 sm:py-16">
      <header className="mb-8 rounded-3xl border border-[#F3D5DC] bg-[#FCEEF1] px-5 py-8 shadow-[0_8px_24px_rgba(232,111,138,0.06)] sm:px-8 sm:py-10">
        <SectionHeading
          eyebrow="Kept for another visit"
          title="Your favourites"
          subtitle="A small collection of dishes you would like to return to. Saved dishes last for this visit."
        />
      </header>
      <div>
        <FavouritesList dishes={menuItems} />
      </div>
    </div>
  );
}

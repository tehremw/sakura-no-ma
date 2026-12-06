import type { Metadata } from "next";
import MenuBrowser from "@/components/MenuBrowser";
import { categories } from "@/data/menu";
import { getAllDishes } from "@/lib/services/menu";

export const metadata: Metadata = { title: "The Menu", description: "Explore the Sakura no Ma menu: sushi, ramen, donburi, tempura, desserts and drinks. Search, filter and sort the dishes." };
interface MenuPageProps { searchParams: Promise<{ category?: string }>; }

export default async function MenuPage({ searchParams }: MenuPageProps) {
  const { category } = await searchParams;
  const menuItems = await getAllDishes(); // read straight from PostgreSQL
  const initialCategory = categories.find((name) => name === category) ?? "All";
  return (
    <div className="min-h-[70vh]">
      <header className="relative overflow-hidden rounded-b-[2rem] border-b border-[#F3D5DC] bg-[#FCEEF1]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 opacity-60 sm:right-8 sm:top-4">
          <svg viewBox="0 0 48 48" className="h-full w-full" fill="#F7B9C8" stroke="#E86F8A" strokeWidth="1">
            <circle cx="24" cy="10" r="7" />
            <circle cx="37" cy="20" r="7" />
            <circle cx="32" cy="35" r="7" />
            <circle cx="16" cy="35" r="7" />
            <circle cx="11" cy="20" r="7" />
            <circle cx="24" cy="24" r="5" fill="#E86F8A" stroke="none" />
          </svg>
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-5 px-6 py-14 sm:px-10 sm:py-16 md:grid-cols-[.7fr_1.3fr] md:items-end">
          <p className="eyebrow inline-flex w-fit items-center gap-2 rounded-full border border-[#F3D5DC] bg-white/80 px-3 py-2">
            <span aria-hidden="true">✿</span>
            The kitchen · 01
          </p>
          <div>
            <h1 className="font-display text-5xl font-medium leading-none tracking-[-.03em] text-[#36242B] sm:text-6xl">The menu</h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#7A5C66] sm:text-base">
              A considered collection of Japanese comforts and seasonal favourites, prepared fresh and served with care.
            </p>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 sm:py-16">
        <MenuBrowser dishes={menuItems} initialCategory={initialCategory} />
      </div>
    </div>
  );
}

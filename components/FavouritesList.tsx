"use client";
// Client Component because it needs the favourites list from context.

import DishCard from "@/components/DishCard";
import ButtonLink from "@/components/ButtonLink";
import { useFavourites } from "@/context/FavouritesContext";
import type { MenuItem } from "@/data/menu";

interface FavouritesListProps {
  dishes: MenuItem[]; // the whole menu; we keep only the hearted ones
}

export default function FavouritesList({ dishes }: FavouritesListProps) {
  const { isFavourite, count } = useFavourites();
  const favouriteDishes = dishes.filter((dish) => isFavourite(dish.id));

  if (favouriteDishes.length === 0) {
    return (
      <section className="rounded-3xl border border-[#F3D5DC] bg-white px-6 py-12 text-center shadow-[0_8px_24px_rgba(232,111,138,0.08)] sm:px-10 sm:py-16">
        <svg aria-hidden="true" viewBox="0 0 64 64" className="mx-auto h-16 w-16 text-[#E86F8A]" fill="currentColor">
          <circle cx="32" cy="13" r="10" />
          <circle cx="49" cy="25" r="10" />
          <circle cx="43" cy="45" r="10" />
          <circle cx="21" cy="45" r="10" />
          <circle cx="15" cy="25" r="10" />
          <circle cx="32" cy="31" r="7" fill="#F7B9C8" />
        </svg>
        <p className="mt-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#A63D56]">A little sakura wish</p>
        <h2 className="mt-4 font-display text-3xl font-medium text-[#36242B]">A place for a future favourite.</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#7A5C66]">
          Save a dish with the heart beside it, and it will be waiting here for your next visit.
        </p>
        <div className="mt-6">
          <ButtonLink href="/menu" variant="outline">Browse the menu</ButtonLink>
        </div>
      </section>
    );
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-[#F3D5DC] bg-[#FCEEF1] px-4 py-3">
        <p className="eyebrow">Saved for another visit</p>
        <p className="tabular-nums rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#A63D56]">{count} {count === 1 ? "dish" : "dishes"}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {favouriteDishes.map((dish, index) => (
          <DishCard key={dish.id} dish={dish} variant="editorial" priority={index === 0} />
        ))}
      </div>
    </div>
  );
}

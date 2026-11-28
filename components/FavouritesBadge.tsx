"use client";
// Client Component because it reads the live favourites count from context.
// It is a tiny "island" so the Navbar itself can stay a Server Component.

import { useFavourites } from "@/context/FavouritesContext";
import type { FC } from "react";

interface FavouritesBadgeProps {
  children?: never;
}

const FavouritesBadge: FC<FavouritesBadgeProps> = () => {
  const { count } = useFavourites();

  return (
    <span
      className="tabular-nums inline-flex h-6 min-w-6 items-center justify-center gap-1 rounded-full border border-[#F3D5DC] bg-[#FCEEF1] px-1.5 text-[9px] font-bold text-[#A63D56]"
      aria-label={`${count} favourite dishes`}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3 text-[#D65875]">
        <path d="M10 1.5c1.9 0 2.8 2.7 2 4.2 1.5-1.3 4.4-1.3 4.8.5.4 1.8-1.8 3.2-3.5 3.1 1.8.8 2.9 3.5 1.5 4.8-1.4 1.2-3.7-.2-4.3-1.8-.2 1.9-2.4 3.8-4 2.8-1.6-.9-.8-3.6.7-4.8-1.8.7-4.5-.3-4.5-2.1 0-1.9 2.7-2.8 4.4-2.1C5.7 4.7 6.7 1.5 8.5 1.5c.6 0 1.1.4 1.5 1.1Z" />
        <circle cx="10" cy="8.5" r="1.5" fill="#FFF9FA" />
      </svg>
      {count}
    </span>
  );
};

export default FavouritesBadge;

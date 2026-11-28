"use client";
// Client Component because it toggles a dish in the favourites context.

import { useFavourites } from "@/context/FavouritesContext";

interface FavouriteButtonProps {
  dishId: string;
  dishName: string;
}

export default function FavouriteButton({ dishId, dishName }: FavouriteButtonProps) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const saved = isFavourite(dishId);

  return (
    <button
      type="button"
      onClick={() => toggleFavourite(dishId)}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${dishName} from favourites` : `Add ${dishName} to favourites`}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/95 text-[#D65875] shadow-[0_4px_14px_rgba(232,111,138,0.2)] transition-all duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D65875] active:scale-95 ${
        saved
          ? "text-[#A63D56] motion-safe:animate-heart-pop"
          : "hover:bg-[#FCEEF1] hover:text-[#A63D56]"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.4-9.5 9-9.5 9Z" />
      </svg>
    </button>
  );
}

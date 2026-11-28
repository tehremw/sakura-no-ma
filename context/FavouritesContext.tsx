"use client";
// Client Component because it keeps the favourites list in useState
// and shares it with every page through React Context.

import { createContext, useContext, useState } from "react";

interface FavouritesContextValue {
  favouriteIds: string[]; // ids of the dishes the visitor has hearted
  count: number; // how many favourites (shown in the Navbar)
  isFavourite: (id: string) => boolean;
  toggleFavourite: (id: string) => void;
}

const FavouritesContext = createContext<FavouritesContextValue | null>(null);

export function FavouritesProvider({ children }: { children: React.ReactNode }) {
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);

  // Add the id if it is missing, remove it if it is already there
  function toggleFavourite(id: string) {
    setFavouriteIds((current) =>
      current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id]
    );
  }

  function isFavourite(id: string) {
    return favouriteIds.includes(id);
  }

  return (
    <FavouritesContext.Provider
      value={{ favouriteIds, count: favouriteIds.length, isFavourite, toggleFavourite }}
    >
      {children}
    </FavouritesContext.Provider>
  );
}

// Small helper hook so components can write: const { count } = useFavourites();
export function useFavourites(): FavouritesContextValue {
  const context = useContext(FavouritesContext);
  if (!context) {
    throw new Error("useFavourites must be used inside FavouritesProvider");
  }
  return context;
}

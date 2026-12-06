"use client";
// Client Component because it keeps the favourites list in useState
// and shares it with every page through React Context.
// The list is now saved in the database per user (Server Action); the heart still
// updates instantly (optimistic) and is rolled back if the server says no.

import { createContext, useContext, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toggleFavouriteAction } from "@/app/actions/favourites";

interface FavouritesContextValue {
  favouriteIds: string[]; // ids of the dishes the visitor has hearted
  count: number; // how many favourites (shown in the Navbar)
  isFavourite: (id: string) => boolean;
  toggleFavourite: (id: string) => void;
}

const FavouritesContext = createContext<FavouritesContextValue | null>(null);

interface FavouritesProviderProps {
  children: React.ReactNode;
  initialIds: string[]; // loaded from the database on the server
  isLoggedIn: boolean;
}

export function FavouritesProvider({ children, initialIds, isLoggedIn }: FavouritesProviderProps) {
  const [favouriteIds, setFavouriteIds] = useState<string[]>(initialIds);
  const router = useRouter();
  const pathname = usePathname();

  function flip(id: string) {
    setFavouriteIds((current) =>
      current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id]
    );
  }

  // Add the id if it is missing, remove it if it is already there
  function toggleFavourite(id: string) {
    // Logged-out visitors are sent to log in, then brought back to this page
    if (!isLoggedIn) {
      router.push(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
      return;
    }
    flip(id); // optimistic update
    toggleFavouriteAction(id)
      .then((result) => {
        if (!result.ok) {
          flip(id); // roll back
          if (result.reason === "login") router.push(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
        } else {
          router.refresh(); // keeps server-rendered lists (favourites page) in sync
        }
      })
      .catch(() => flip(id));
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

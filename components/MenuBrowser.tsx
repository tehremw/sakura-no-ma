"use client";
// Client Component because search text, category and sort order are kept in
// useState and change when the visitor types or clicks.

import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import SortSelect from "@/components/SortSelect";
import DishCard from "@/components/DishCard";
import type { MenuItem } from "@/data/menu";
import type { CategoryChoice, SortOption } from "@/types/menu";

interface MenuBrowserProps {
  dishes: MenuItem[];
  initialCategory: CategoryChoice; // comes from the URL, e.g. /menu?category=Ramen
}

export default function MenuBrowser({ dishes, initialCategory }: MenuBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryChoice>(initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>("default");

  // Step 1: keep only dishes that match the search text and the category
  const search = query.trim().toLowerCase();
  const matching = dishes.filter(
    (dish) =>
      (category === "All" || dish.category === category) &&
      dish.name.toLowerCase().includes(search)
  );

  // Step 2: sort a COPY of the list (never change the original array)
  const visibleDishes = [...matching];
  if (sortBy === "price-asc") visibleDishes.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") visibleDishes.sort((a, b) => b.price - a.price);
  if (sortBy === "name") visibleDishes.sort((a, b) => a.name.localeCompare(b.name));

  function clearFilters() {
    setQuery("");
    setCategory("All");
    setSortBy("default");
  }

  return (
    <div>
      <div className="border-y border-[#F3D5DC] py-5">
        <div className="grid gap-5 sm:grid-cols-[1fr_15rem] sm:items-end">
          <SearchBar value={query} onChange={setQuery} />
          <SortSelect value={sortBy} onChange={setSortBy} />
        </div>

        <div className="mt-5">
          <CategoryFilter selected={category} onSelect={setCategory} />
        </div>

        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#F3D5DC] bg-[#FCEEF1] px-3 py-1.5 text-xs text-[#7A5C66]" aria-live="polite">
          <span className="tabular-nums font-bold text-[#A63D56]">{visibleDishes.length}</span>
          <span>{visibleDishes.length === 1 ? "dish" : "dishes"}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{dishes.length} total</span>
        </p>
      </div>

      {visibleDishes.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#F3D5DC] bg-white px-6 py-12 text-center sm:px-10">
          <p className="font-display text-2xl text-[#36242B]">Nothing on the menu just yet.</p>
          <p className="mt-2 text-sm text-[#7A5C66]">Try another search or choose a different course.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-full border border-[#F3D5DC] bg-white px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[.14em] text-[#36242B] transition-colors hover:border-[#E86F8A] hover:bg-[#FCEEF1] hover:text-[#A63D56]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDishes.map((dish, index) => (
            <DishCard key={dish.id} dish={dish} priority={index === 0} />
          ))}
        </div>
      )}
    </div>
  );
}

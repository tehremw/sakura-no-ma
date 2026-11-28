import type { Category } from "@/data/menu";

// "All" means no category filter
export type CategoryChoice = Category | "All";

export type SortOption = "default" | "price-asc" | "price-desc" | "name";

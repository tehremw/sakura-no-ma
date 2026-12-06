// Menu types and constants for Sakura no Ma. The dishes themselves now live in
// PostgreSQL (see prisma/schema.prisma); prisma/seed-data.ts holds the seed copy.

export type Category =
  | "Sushi & Sashimi"
  | "Ramen"
  | "Donburi"
  | "Tempura & Starters"
  | "Desserts"
  | "Drinks";

export interface MenuItem {
  id: string; // URL slug, used in /menu/[id]
  name: string;
  japaneseName: string;
  category: Category;
  description: string;
  price: number; // in Rs.
  image: string; // image URL for this dish
  ingredients: string[];
  isVegetarian: boolean;
  isPopular: boolean; // popular dishes are shown on the Home page
}

export const categories: Category[] = [
  "Sushi & Sashimi",
  "Ramen",
  "Donburi",
  "Tempura & Starters",
  "Desserts",
  "Drinks",
];

// Category imagery is used by the homepage explorer; dishes have individual photos.
export const categoryImages: Record<Category, string> = {
  "Sushi & Sashimi": "https://res.cloudinary.com/the-infatuation/image/upload/c_fill,w_1600,ar_5:3,g_auto,f_auto/cms/reviews/kurumaya/GiuliaVerdinelli_Kurumaya_TakeSushiSet4",
  Ramen: "https://d3nrav7vo3lya8.cloudfront.net/profile_photos/ramen/35p.webp",
  Donburi: "https://cdn.fontrip.com/fontour/file/show/b5GxB/720x500.jpg",
  "Tempura & Starters": "https://rimage.gnst.jp/rest/img/gpuf9hjz0000/s_0n8x.jpg?t=1710912576",
  Desserts: "https://cdn.shopify.com/s/files/1/0665/5000/6018/files/11_695c2304-bb1d-4de1-9306-da655b9136c0.jpg?v=1717906404",
  Drinks: "https://cdn.shopify.com/s/files/1/0863/8028/2137/files/matcha_latte.webp?v=1765014004",
};

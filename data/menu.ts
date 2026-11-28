// Mock menu data for Sakura no Ma. No backend: everything is a plain array.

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

const dishPhoto = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900&fit=crop`;

export const menuItems: MenuItem[] = [
  // ----- Sushi & Sashimi -----
  {
    id: "salmon-nigiri",
    name: "Salmon Nigiri",
    japaneseName: "サーモン握り",
    category: "Sushi & Sashimi",
    description: "Two pieces of silky salmon over hand-pressed sushi rice with a touch of wasabi.",
    price: 950,
    image: dishPhoto(858501),
    ingredients: ["Salmon", "Sushi rice", "Wasabi", "Rice vinegar"],
    isVegetarian: false,
    isPopular: true,
  },
  {
    id: "dragon-roll",
    name: "Dragon Roll",
    japaneseName: "ドラゴンロール",
    category: "Sushi & Sashimi",
    description: "Eight pieces of shrimp tempura roll topped with sliced avocado and sweet eel sauce.",
    price: 1850,
    image: dishPhoto(17584444),
    ingredients: ["Shrimp tempura", "Avocado", "Cucumber", "Nori", "Eel sauce"],
    isVegetarian: false,
    isPopular: true,
  },
  {
    id: "tuna-sashimi",
    name: "Tuna Sashimi",
    japaneseName: "マグロ刺身",
    category: "Sushi & Sashimi",
    description: "Five thick slices of fresh tuna served with shredded daikon and shiso leaf.",
    price: 1650,
    image: dishPhoto(10432476),
    ingredients: ["Tuna", "Daikon", "Shiso", "Soy sauce"],
    isVegetarian: false,
    isPopular: false,
  },

  // ----- Ramen -----
  {
    id: "tonkotsu-ramen",
    name: "Tonkotsu Ramen",
    japaneseName: "豚骨ラーメン",
    category: "Ramen",
    description: "Rich pork bone broth simmered for 12 hours, with chashu, egg and spring onion.",
    price: 1650,
    image: dishPhoto(29989995),
    ingredients: ["Pork broth", "Ramen noodles", "Chashu pork", "Soft egg", "Spring onion"],
    isVegetarian: false,
    isPopular: true,
  },
  {
    id: "shoyu-ramen",
    name: "Shoyu Ramen",
    japaneseName: "醤油ラーメン",
    category: "Ramen",
    description: "Clear chicken broth seasoned with soy sauce, topped with bamboo shoots and nori.",
    price: 1450,
    image: dishPhoto(37106178),
    ingredients: ["Chicken broth", "Soy sauce", "Ramen noodles", "Bamboo shoots", "Nori"],
    isVegetarian: false,
    isPopular: false,
  },
  {
    id: "veggie-miso-ramen",
    name: "Veggie Miso Ramen",
    japaneseName: "野菜味噌ラーメン",
    category: "Ramen",
    description: "Warm miso broth with corn, mushrooms, tofu and baby spinach.",
    price: 1350,
    image: dishPhoto(37283917),
    ingredients: ["Miso broth", "Ramen noodles", "Tofu", "Corn", "Mushrooms", "Spinach"],
    isVegetarian: true,
    isPopular: false,
  },

  // ----- Donburi -----
  {
    id: "katsudon",
    name: "Katsudon",
    japaneseName: "カツ丼",
    category: "Donburi",
    description: "Crispy breaded chicken cutlet simmered with egg and onion over steamed rice.",
    price: 1500,
    image: dishPhoto(32789244),
    ingredients: ["Chicken cutlet", "Egg", "Onion", "Dashi", "Steamed rice"],
    isVegetarian: false,
    isPopular: true,
  },
  {
    id: "gyudon",
    name: "Gyudon",
    japaneseName: "牛丼",
    category: "Donburi",
    description: "Thinly sliced beef and onion in a sweet soy sauce, served over rice.",
    price: 1600,
    image: dishPhoto(3799314),
    ingredients: ["Beef", "Onion", "Soy sauce", "Mirin", "Steamed rice"],
    isVegetarian: false,
    isPopular: false,
  },
  {
    id: "oyakodon",
    name: "Oyakodon",
    japaneseName: "親子丼",
    category: "Donburi",
    description: "Tender chicken and soft-cooked egg in a light dashi sauce over rice.",
    price: 1400,
    image: dishPhoto(37297724),
    ingredients: ["Chicken", "Egg", "Onion", "Dashi", "Steamed rice"],
    isVegetarian: false,
    isPopular: false,
  },

  // ----- Tempura & Starters -----
  {
    id: "ebi-tempura",
    name: "Ebi Tempura",
    japaneseName: "海老天ぷら",
    category: "Tempura & Starters",
    description: "Five large prawns in a light, crisp batter with tentsuyu dipping sauce.",
    price: 1350,
    image: dishPhoto(8953713),
    ingredients: ["Prawns", "Tempura batter", "Tentsuyu sauce", "Grated daikon"],
    isVegetarian: false,
    isPopular: false,
  },
  {
    id: "vegetable-tempura",
    name: "Vegetable Tempura",
    japaneseName: "野菜天ぷら",
    category: "Tempura & Starters",
    description: "Sweet potato, pumpkin, green beans and mushrooms fried until golden.",
    price: 1100,
    image: dishPhoto(10695967),
    ingredients: ["Sweet potato", "Pumpkin", "Green beans", "Mushrooms", "Tempura batter"],
    isVegetarian: true,
    isPopular: false,
  },
  {
    id: "chicken-gyoza",
    name: "Chicken Gyoza",
    japaneseName: "鶏餃子",
    category: "Tempura & Starters",
    description: "Six pan-fried dumplings with a crisp base, served with ponzu dipping sauce.",
    price: 900,
    image: dishPhoto(1860196),
    ingredients: ["Chicken", "Cabbage", "Garlic", "Ginger", "Dumpling wrapper", "Ponzu"],
    isVegetarian: false,
    isPopular: false,
  },

  // ----- Desserts -----
  {
    id: "mochi-ice-cream",
    name: "Mochi Ice Cream",
    japaneseName: "もちアイス",
    category: "Desserts",
    description: "Three soft rice-cake balls filled with strawberry, matcha and vanilla ice cream.",
    price: 750,
    image: dishPhoto(27672711),
    ingredients: ["Rice flour", "Ice cream", "Strawberry", "Matcha", "Vanilla"],
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: "dorayaki",
    name: "Dorayaki",
    japaneseName: "どら焼き",
    category: "Desserts",
    description: "Two fluffy honey pancakes sandwiching sweet red bean paste.",
    price: 650,
    image: dishPhoto(32042060),
    ingredients: ["Flour", "Honey", "Eggs", "Red bean paste"],
    isVegetarian: true,
    isPopular: false,
  },
  {
    id: "matcha-cheesecake",
    name: "Matcha Cheesecake",
    japaneseName: "抹茶チーズケーキ",
    category: "Desserts",
    description: "Creamy baked cheesecake with ceremonial-grade matcha on a biscuit base.",
    price: 850,
    image: dishPhoto(29300014),
    ingredients: ["Cream cheese", "Matcha", "Biscuit base", "Cream"],
    isVegetarian: true,
    isPopular: false,
  },

  // ----- Drinks -----
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    japaneseName: "抹茶ラテ",
    category: "Drinks",
    description: "Stone-ground matcha whisked with steamed milk, served hot or iced.",
    price: 550,
    image: dishPhoto(31599066),
    ingredients: ["Matcha", "Milk", "Sugar syrup"],
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: "sakura-lemonade",
    name: "Sakura Lemonade",
    japaneseName: "桜レモネード",
    category: "Drinks",
    description: "Fresh lemonade with cherry blossom syrup and sparkling water.",
    price: 500,
    image: dishPhoto(4276715),
    ingredients: ["Lemon", "Cherry blossom syrup", "Sparkling water", "Ice"],
    isVegetarian: true,
    isPopular: false,
  },
  {
    id: "iced-hojicha",
    name: "Iced Hojicha",
    japaneseName: "アイスほうじ茶",
    category: "Drinks",
    description: "Roasted green tea with a smooth, toasty flavour, served over ice.",
    price: 450,
    image: dishPhoto(6087684),
    ingredients: ["Roasted green tea", "Ice"],
    isVegetarian: true,
    isPopular: false,
  },
];

// Find one dish by its id (returns undefined when the id is unknown)
export function getDishById(id: string): MenuItem | undefined {
  return menuItems.find((dish) => dish.id === id);
}

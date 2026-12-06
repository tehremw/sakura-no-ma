// Menu data access. Used by Server Components, Server Actions and Route Handlers.
// `select` lists exactly the columns we return, so nothing unexpected leaks.
import { prisma } from "@/lib/prisma";
import { HttpError } from "@/lib/errors";
import type { Prisma } from "@/generated/prisma/client";
import type { Category, MenuItem } from "@/data/menu";
import type { MenuItemInput } from "@/lib/validation";

const menuSelect = {
  id: true,
  slug: true,
  name: true,
  japaneseName: true,
  description: true,
  price: true,
  image: true,
  ingredients: true,
  isVegetarian: true,
  isPopular: true,
  position: true,
  category: { select: { id: true, name: true } },
} satisfies Prisma.MenuItemSelect;

type MenuRow = Prisma.MenuItemGetPayload<{ select: typeof menuSelect }>;

// Shape used by the (unchanged) A3 components: id = the URL slug
export function toDish(row: MenuRow): MenuItem {
  return {
    id: row.slug,
    name: row.name,
    japaneseName: row.japaneseName,
    category: row.category.name as Category,
    description: row.description,
    price: row.price,
    image: row.image,
    ingredients: row.ingredients,
    isVegetarian: row.isVegetarian,
    isPopular: row.isPopular,
  };
}

// Shape returned by the JSON API
export function toApiItem(row: MenuRow) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    japaneseName: row.japaneseName,
    description: row.description,
    price: row.price,
    image: row.image,
    ingredients: row.ingredients,
    isVegetarian: row.isVegetarian,
    isPopular: row.isPopular,
    category: row.category.name,
  };
}

const defaultOrder: Prisma.MenuItemOrderByWithRelationInput[] = [{ position: "asc" }, { name: "asc" }];

export async function getAllDishes(): Promise<MenuItem[]> {
  const rows = await prisma.menuItem.findMany({ select: menuSelect, orderBy: defaultOrder });
  return rows.map(toDish);
}

export async function getPopularDishes(): Promise<MenuItem[]> {
  const rows = await prisma.menuItem.findMany({ where: { isPopular: true }, select: menuSelect, orderBy: defaultOrder });
  return rows.map(toDish);
}

export async function getDishBySlug(slug: string): Promise<MenuItem | null> {
  const row = await prisma.menuItem.findUnique({ where: { slug }, select: menuSelect });
  return row ? toDish(row) : null;
}

export async function getRelatedDishes(category: string, excludeSlug: string, take = 3): Promise<MenuItem[]> {
  const rows = await prisma.menuItem.findMany({
    where: { category: { name: category }, slug: { not: excludeSlug } },
    select: menuSelect,
    orderBy: defaultOrder,
    take,
  });
  return rows.map(toDish);
}

// How many dishes per category (home page category cards)
export async function getCategoryCounts(): Promise<Record<string, number>> {
  const rows = await prisma.category.findMany({ select: { name: true, _count: { select: { menuItems: true } } } });
  return Object.fromEntries(rows.map((row) => [row.name, row._count.menuItems]));
}

export interface MenuListQuery {
  q?: string;
  category?: string;
  sort?: "default" | "price-asc" | "price-desc" | "name";
  page: number;
  limit: number;
}

// Search + filter + sort + pagination (used by GET /api/menu)
export async function listMenu(query: MenuListQuery) {
  const where: Prisma.MenuItemWhereInput = {
    ...(query.q ? { name: { contains: query.q, mode: "insensitive" } } : {}),
    ...(query.category ? { category: { name: query.category } } : {}),
  };
  const orderBy: Prisma.MenuItemOrderByWithRelationInput[] =
    query.sort === "price-asc" ? [{ price: "asc" }, { name: "asc" }]
    : query.sort === "price-desc" ? [{ price: "desc" }, { name: "asc" }]
    : query.sort === "name" ? [{ name: "asc" }]
    : defaultOrder;

  const [total, rows] = await Promise.all([
    prisma.menuItem.count({ where }),
    prisma.menuItem.findMany({ where, orderBy, select: menuSelect, skip: (query.page - 1) * query.limit, take: query.limit }),
  ]);
  return { items: rows.map(toApiItem), total, page: query.page, limit: query.limit, pages: Math.max(1, Math.ceil(total / query.limit)) };
}

// The API accepts either the database id or the slug in /api/menu/[id]
export async function getMenuItemByIdOrSlug(idOrSlug: string) {
  const row = await prisma.menuItem.findFirst({ where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] }, select: menuSelect });
  if (!row) throw new HttpError(404, "Menu item not found.");
  return row;
}

function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "dish";
}

async function categoryIdByName(name: string): Promise<string> {
  const category = await prisma.category.findUnique({ where: { name }, select: { id: true } });
  if (!category) throw new HttpError(400, "Unknown category.", { category: "Choose one of the existing categories." });
  return category.id;
}

export async function createMenuItem(input: MenuItemInput) {
  const slug = input.slug || slugify(input.name);
  const exists = await prisma.menuItem.findUnique({ where: { slug }, select: { id: true } });
  if (exists) throw new HttpError(409, "A dish with this slug already exists.", { slug: "This slug is already used." });
  const last = await prisma.menuItem.aggregate({ _max: { position: true } });
  const row = await prisma.menuItem.create({
    data: {
      slug,
      name: input.name,
      japaneseName: input.japaneseName,
      description: input.description,
      price: input.price,
      image: input.image,
      ingredients: input.ingredients,
      isVegetarian: input.isVegetarian,
      isPopular: input.isPopular,
      position: (last._max.position ?? 0) + 10,
      categoryId: await categoryIdByName(input.category),
    },
    select: menuSelect,
  });
  return row;
}

export async function updateMenuItem(idOrSlug: string, input: Partial<MenuItemInput>) {
  const current = await getMenuItemByIdOrSlug(idOrSlug);
  if (input.slug && input.slug !== current.slug) {
    const clash = await prisma.menuItem.findUnique({ where: { slug: input.slug }, select: { id: true } });
    if (clash) throw new HttpError(409, "A dish with this slug already exists.", { slug: "This slug is already used." });
  }
  const { category, ...rest } = input;
  return prisma.menuItem.update({
    where: { id: current.id },
    data: {
      ...rest,
      slug: input.slug || undefined, // empty slug means "keep the old one"
      ...(category ? { categoryId: await categoryIdByName(category) } : {}),
    },
    select: menuSelect,
  });
}

export async function deleteMenuItem(idOrSlug: string) {
  const current = await getMenuItemByIdOrSlug(idOrSlug);
  await prisma.menuItem.delete({ where: { id: current.id } }); // favourites go with it (onDelete: Cascade)
  return current;
}

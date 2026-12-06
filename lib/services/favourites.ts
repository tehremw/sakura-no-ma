// Favourites: the join table between a user and the dishes they saved.
import { prisma } from "@/lib/prisma";
import { HttpError } from "@/lib/errors";
import { Prisma } from "@/generated/prisma/client";

// slugs of the dishes this user saved (the A3 components identify dishes by slug)
export async function listFavouriteSlugs(userId: string): Promise<string[]> {
  const rows = await prisma.favourite.findMany({
    where: { userId },
    orderBy: { createdAt: "asc" },
    select: { menuItem: { select: { slug: true } } },
  });
  return rows.map((row) => row.menuItem.slug);
}

async function dishIdFor(idOrSlug: string): Promise<string> {
  const dish = await prisma.menuItem.findFirst({ where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] }, select: { id: true } });
  if (!dish) throw new HttpError(404, "Dish not found.");
  return dish.id;
}

// Idempotent add: saving the same dish twice is fine
export async function addFavourite(userId: string, idOrSlug: string) {
  const menuItemId = await dishIdFor(idOrSlug);
  await prisma.favourite.upsert({
    where: { userId_menuItemId: { userId, menuItemId } },
    create: { userId, menuItemId },
    update: {},
  });
}

export async function removeFavourite(userId: string, idOrSlug: string) {
  const menuItemId = await dishIdFor(idOrSlug);
  try {
    await prisma.favourite.delete({ where: { userId_menuItemId: { userId, menuItemId } } });
  } catch (error) {
    // already removed: nothing to do
    if (!(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025")) throw error;
  }
}

// Used by the heart button: returns the new state (true = saved)
export async function toggleFavourite(userId: string, idOrSlug: string): Promise<boolean> {
  const menuItemId = await dishIdFor(idOrSlug);
  const existing = await prisma.favourite.findUnique({ where: { userId_menuItemId: { userId, menuItemId } }, select: { userId: true } });
  if (existing) {
    await removeFavourite(userId, idOrSlug);
    return false;
  }
  await addFavourite(userId, idOrSlug);
  return true;
}

// /api/menu/[id]   [id] = database id or slug
// GET (public) | PUT full replace (ADMIN) | PATCH partial update (ADMIN) | DELETE (ADMIN)
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { handle, readJson } from "@/lib/api";
import { requireActor } from "@/lib/authz";
import { menuItemBaseSchema, menuItemPatchSchema } from "@/lib/validation";
import { deleteMenuItem, getMenuItemByIdOrSlug, toApiItem, updateMenuItem } from "@/lib/services/menu";

// In Next.js 16 `params` is a Promise and must be awaited
type Ctx = { params: Promise<{ id: string }> };

function refresh(slug: string) {
  revalidatePath("/menu");
  revalidatePath(`/menu/${slug}`);
  revalidatePath("/");
}

export const GET = handle(async (_request: Request, { params }: Ctx) => {
  const { id } = await params;
  return NextResponse.json(toApiItem(await getMenuItemByIdOrSlug(id)));
});

export const PUT = handle(async (request: Request, { params }: Ctx) => {
  await requireActor("ADMIN");
  const { id } = await params;
  const input = menuItemBaseSchema.parse(await readJson(request)); // PUT needs every field
  const updated = await updateMenuItem(id, input);
  refresh(updated.slug);
  return NextResponse.json(toApiItem(updated));
});

export const PATCH = handle(async (request: Request, { params }: Ctx) => {
  await requireActor("ADMIN");
  const { id } = await params;
  const input = menuItemPatchSchema.parse(await readJson(request)); // any subset of fields
  const updated = await updateMenuItem(id, input);
  refresh(updated.slug);
  return NextResponse.json(toApiItem(updated));
});

export const DELETE = handle(async (_request: Request, { params }: Ctx) => {
  await requireActor("ADMIN");
  const { id } = await params;
  const removed = await deleteMenuItem(id);
  refresh(removed.slug);
  return NextResponse.json({ message: "Menu item deleted.", id: removed.id });
});

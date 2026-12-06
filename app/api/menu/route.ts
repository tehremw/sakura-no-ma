// GET  /api/menu   (public)  ?q=ramen&category=Ramen&sort=price-asc&page=1&limit=12
// POST /api/menu   (ADMIN)   body: dish fields
import { NextResponse } from "next/server";
import { handle, readJson } from "@/lib/api";
import { requireActor } from "@/lib/authz";
import { menuItemBaseSchema, pageQuerySchema } from "@/lib/validation";
import { createMenuItem, listMenu, toApiItem } from "@/lib/services/menu";
import { revalidatePath } from "next/cache";

export const GET = handle(async (request: Request) => {
  const params = Object.fromEntries(new URL(request.url).searchParams);
  const query = pageQuerySchema.parse(params); // bad ?page=abc -> 400
  return NextResponse.json(await listMenu(query));
});

export const POST = handle(async (request: Request) => {
  await requireActor("ADMIN"); // 401 not logged in, 403 not an admin
  const input = menuItemBaseSchema.parse(await readJson(request));
  const created = await createMenuItem(input);
  revalidatePath("/menu");
  revalidatePath("/");
  return NextResponse.json(toApiItem(created), { status: 201 });
});

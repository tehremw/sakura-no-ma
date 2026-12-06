// GET  /api/favourites  (login)  -> the caller's saved dishes (slugs)
// POST /api/favourites  (login)  body: { dish: "<slug or id>" }
import { NextResponse } from "next/server";
import { z } from "zod";
import { handle, readJson } from "@/lib/api";
import { requireActor } from "@/lib/authz";
import { addFavourite, listFavouriteSlugs } from "@/lib/services/favourites";

export const GET = handle(async () => {
  const actor = await requireActor();
  return NextResponse.json({ favourites: await listFavouriteSlugs(actor.id) });
});

export const POST = handle(async (request: Request) => {
  const actor = await requireActor();
  const { dish } = z.object({ dish: z.string().trim().min(1, "dish is required").max(100) }).parse(await readJson(request));
  await addFavourite(actor.id, dish); // 404 when the dish does not exist
  return NextResponse.json({ message: "Saved.", dish }, { status: 201 });
});

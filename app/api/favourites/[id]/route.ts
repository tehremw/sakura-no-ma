// DELETE /api/favourites/[id]  (login)  [id] = dish slug or id. Only touches the caller's own row.
import { NextResponse } from "next/server";
import { handle } from "@/lib/api";
import { requireActor } from "@/lib/authz";
import { removeFavourite } from "@/lib/services/favourites";

export const DELETE = handle(async (_request: Request, { params }: { params: Promise<{ id: string }> }) => {
  const actor = await requireActor();
  const { id } = await params;
  await removeFavourite(actor.id, id);
  return NextResponse.json({ message: "Removed.", dish: id });
});

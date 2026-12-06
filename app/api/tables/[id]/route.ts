// PATCH / DELETE /api/tables/[id] (ADMIN)
import { NextResponse } from "next/server";
import { handle, readJson } from "@/lib/api";
import { requireActor } from "@/lib/authz";
import { tablePatchSchema } from "@/lib/validation";
import { deleteTable, updateTable } from "@/lib/services/tables";

type Ctx = { params: Promise<{ id: string }> };

export const PATCH = handle(async (request: Request, { params }: Ctx) => {
  await requireActor("ADMIN");
  const { id } = await params;
  return NextResponse.json(await updateTable(id, tablePatchSchema.parse(await readJson(request))));
});

export const DELETE = handle(async (_request: Request, { params }: Ctx) => {
  await requireActor("ADMIN");
  const { id } = await params;
  await deleteTable(id);
  return NextResponse.json({ message: "Table deleted.", id });
});

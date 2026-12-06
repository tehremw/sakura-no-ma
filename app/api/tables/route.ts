// GET /api/tables (ADMIN or STAFF) | POST /api/tables (ADMIN)
import { NextResponse } from "next/server";
import { handle, readJson } from "@/lib/api";
import { requireActor } from "@/lib/authz";
import { tableSchema } from "@/lib/validation";
import { createTable, listTables } from "@/lib/services/tables";

export const GET = handle(async () => {
  await requireActor("ADMIN", "STAFF");
  return NextResponse.json({ items: await listTables() });
});

export const POST = handle(async (request: Request) => {
  await requireActor("ADMIN");
  const input = tableSchema.parse(await readJson(request));
  return NextResponse.json(await createTable(input), { status: 201 });
});

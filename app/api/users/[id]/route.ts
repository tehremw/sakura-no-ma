// PATCH /api/users/[id] (ADMIN) body: { role }
import { NextResponse } from "next/server";
import { handle, readJson } from "@/lib/api";
import { requireActor } from "@/lib/authz";
import { roleSchema } from "@/lib/validation";
import { updateUserRole } from "@/lib/services/users";
import { z } from "zod";

export const PATCH = handle(async (request: Request, { params }: { params: Promise<{ id: string }> }) => {
  const admin = await requireActor("ADMIN");
  const { id } = await params;
  const { role } = z.object({ role: roleSchema }).parse(await readJson(request));
  return NextResponse.json(await updateUserRole(admin.id, id, role));
});

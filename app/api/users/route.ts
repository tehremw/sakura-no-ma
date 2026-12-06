// GET /api/users (ADMIN) -> all users, never including password hashes
import { NextResponse } from "next/server";
import { handle } from "@/lib/api";
import { requireActor } from "@/lib/authz";
import { listUsers } from "@/lib/services/users";

export const GET = handle(async () => {
  await requireActor("ADMIN");
  return NextResponse.json({ items: await listUsers() });
});

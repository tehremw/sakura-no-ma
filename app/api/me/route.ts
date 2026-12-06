// GET /api/me  (login required)  -> the current user
import { NextResponse } from "next/server";
import { handle } from "@/lib/api";
import { requireActor } from "@/lib/authz";

export const GET = handle(async () => {
  const actor = await requireActor(); // 401 when there is no session
  return NextResponse.json(actor);
});

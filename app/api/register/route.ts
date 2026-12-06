// POST /api/register  (public)  body: { name, email, password, confirmPassword }
import { NextResponse } from "next/server";
import { handle, readJson } from "@/lib/api";
import { registerSchema } from "@/lib/validation";
import { registerUser } from "@/lib/services/users";

export const POST = handle(async (request: Request) => {
  const body = await readJson(request);
  const input = registerSchema.parse(body); // 400 with field messages when invalid
  const user = await registerUser(input); // 409 when the email already exists
  return NextResponse.json(user, { status: 201 }); // never includes the password hash
});

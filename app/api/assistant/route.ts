// POST /api/assistant (login required)  body: { question }  -> { answer, dishes[], mode }
import { NextResponse } from "next/server";
import { z } from "zod";
import { handle, readJson } from "@/lib/api";
import { requireActor } from "@/lib/authz";
import { askMenuAssistant } from "@/lib/services/assistant";

const schema = z.object({ question: z.string().trim().min(3, "Ask a question of at least 3 characters.").max(300, "Keep the question under 300 characters.") });

export const POST = handle(async (request: Request) => {
  await requireActor(); // login required so the API key cannot be used anonymously
  const { question } = schema.parse(await readJson(request));
  return NextResponse.json(await askMenuAssistant(question));
});

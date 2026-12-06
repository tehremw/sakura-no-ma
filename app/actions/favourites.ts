"use server";
// Heart button: saves or removes a favourite for the LOGGED-IN user only.
import { revalidatePath } from "next/cache";
import { getActor } from "@/lib/authz";
import { toggleFavourite } from "@/lib/services/favourites";

export type ToggleResult = { ok: true; saved: boolean } | { ok: false; reason: "login" | "error" };

export async function toggleFavouriteAction(dishSlug: string): Promise<ToggleResult> {
  const actor = await getActor();
  if (!actor) return { ok: false, reason: "login" };
  if (typeof dishSlug !== "string" || dishSlug.length === 0 || dishSlug.length > 100) return { ok: false, reason: "error" };
  try {
    const saved = await toggleFavourite(actor.id, dishSlug); // userId comes from the session, never from the client
    revalidatePath("/favourites");
    revalidatePath("/dashboard");
    return { ok: true, saved };
  } catch (error) {
    console.error("[action] toggleFavourite failed:", error);
    return { ok: false, reason: "error" };
  }
}

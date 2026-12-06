// Server-side authorisation helpers. Every protected Route Handler, Server Action
// and Server Component calls one of these. The session says WHO the user is; the
// role is re-read from the database every time, so a demoted or deleted user
// loses access immediately (the JWT alone could be stale for days).
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { HttpError } from "@/lib/errors";
import type { Role } from "@/generated/prisma/enums";

export interface Actor {
  id: string;
  name: string;
  email: string;
  role: Role;
}

// The logged-in user (fresh from the database) or null
export async function getActor(): Promise<Actor | null> {
  const session = await auth();
  const id = session?.user?.id;
  if (!id) return null;
  return prisma.user.findUnique({ where: { id }, select: { id: true, name: true, email: true, role: true } });
}

// For Route Handlers and Server Actions: throws 401 (not logged in) or 403 (wrong role)
export async function requireActor(...roles: Role[]): Promise<Actor> {
  const actor = await getActor();
  if (!actor) throw new HttpError(401, "You need to log in to do this.");
  if (roles.length > 0 && !roles.includes(actor.role)) {
    throw new HttpError(403, "You do not have permission to do this.");
  }
  return actor;
}

// For protected pages/layouts: redirects instead of throwing
export async function requirePageActor(callbackPath: string, ...roles: Role[]): Promise<Actor> {
  const actor = await getActor();
  if (!actor) redirect(`/login?callbackUrl=${encodeURIComponent(callbackPath)}`);
  if (roles.length > 0 && !roles.includes(actor.role)) redirect("/forbidden");
  return actor;
}

export const isStaffOrAdmin = (role: Role) => role === "ADMIN" || role === "STAFF";

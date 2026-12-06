// Users: registration (bcrypt) and admin views. passwordHash is only ever
// WRITTEN here and READ in auth.ts; no select below returns it.
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { HttpError } from "@/lib/errors";
import type { Role } from "@/generated/prisma/enums";

const BCRYPT_COST = 12;

export const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true,
} as const;

export async function registerUser(input: { name: string; email: string; password: string }) {
  const taken = await prisma.user.findUnique({ where: { email: input.email }, select: { id: true } });
  if (taken) {
    throw new HttpError(409, "An account with this email already exists.", { email: "An account with this email already exists." });
  }
  const passwordHash = await bcrypt.hash(input.password, BCRYPT_COST);
  // new accounts are always plain USERs; nobody can register themselves as admin
  return prisma.user.create({
    data: { name: input.name, email: input.email, passwordHash, role: "USER" },
    select: publicUserSelect,
  });
}

export async function listUsers() {
  return prisma.user.findMany({
    orderBy: [{ role: "asc" }, { createdAt: "asc" }],
    select: { ...publicUserSelect, _count: { select: { reservations: true, favourites: true } } },
  });
}

export async function updateUserRole(adminId: string, userId: string, role: Role) {
  if (adminId === userId) throw new HttpError(409, "You cannot change your own role.");
  return prisma.user.update({ where: { id: userId }, data: { role }, select: publicUserSelect });
}

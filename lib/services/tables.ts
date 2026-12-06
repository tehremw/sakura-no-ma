// Restaurant tables (admin manages them; the booking logic picks one automatically).
import { prisma } from "@/lib/prisma";
import { HttpError } from "@/lib/errors";

const tableSelect = { id: true, label: true, capacity: true, isActive: true } as const;

export const listTables = () => prisma.restaurantTable.findMany({ select: { ...tableSelect, _count: { select: { reservations: true } } }, orderBy: [{ capacity: "asc" }, { label: "asc" }] });

export async function createTable(input: { label: string; capacity: number; isActive: boolean }) {
  const clash = await prisma.restaurantTable.findUnique({ where: { label: input.label }, select: { id: true } });
  if (clash) throw new HttpError(409, "A table with this label already exists.", { label: "This label is already used." });
  return prisma.restaurantTable.create({ data: input, select: tableSelect });
}

export async function updateTable(id: string, input: Partial<{ label: string; capacity: number; isActive: boolean }>) {
  const found = await prisma.restaurantTable.findUnique({ where: { id }, select: { id: true } });
  if (!found) throw new HttpError(404, "Table not found.");
  if (input.label) {
    const clash = await prisma.restaurantTable.findFirst({ where: { label: input.label, id: { not: id } }, select: { id: true } });
    if (clash) throw new HttpError(409, "A table with this label already exists.", { label: "This label is already used." });
  }
  return prisma.restaurantTable.update({ where: { id }, data: input, select: tableSelect });
}

export async function deleteTable(id: string) {
  const found = await prisma.restaurantTable.findUnique({ where: { id }, select: { id: true, _count: { select: { reservations: true } } } });
  if (!found) throw new HttpError(404, "Table not found.");
  if (found._count.reservations > 0) {
    throw new HttpError(409, "This table has reservations. Deactivate it instead of deleting it.");
  }
  await prisma.restaurantTable.delete({ where: { id } });
}

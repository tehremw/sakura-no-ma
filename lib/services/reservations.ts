// Reservation business rules. Everything that touches reservations goes through
// here, so the Server Actions and the Route Handlers behave identically.
//
// DOUBLE-BOOKING PROTECTION (two layers):
//  1. In a transaction we look for an active table that fits the party and has no
//     live booking for that date + time slot, then create the reservation.
//  2. The database itself refuses duplicates: Reservation has a UNIQUE index on
//     (tableId, date, timeSlot, holdsSlot). holdsSlot is true for live bookings
//     and NULL once a booking is cancelled/completed, so a cancellation frees the
//     slot, while two live bookings for the same table and slot are impossible
//     even when two requests arrive at the same moment (one gets error P2002).
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import type { ReservationStatus } from "@/generated/prisma/enums";
import { HttpError } from "@/lib/errors";
import { fromDbDate, getTodayIso, toDbDate } from "@/lib/dates";
import { MAX_GUESTS } from "@/data/reservation";
import type { Actor } from "@/lib/authz";
import type { ReservationInput } from "@/lib/validateReservation";

export const reservationSelect = {
  id: true,
  reference: true,
  name: true,
  phone: true,
  email: true,
  date: true,
  timeSlot: true,
  guests: true,
  specialRequests: true,
  status: true,
  createdAt: true,
  table: { select: { id: true, label: true, capacity: true } },
  user: { select: { id: true, name: true, email: true } },
} satisfies Prisma.ReservationSelect;

type ReservationRow = Prisma.ReservationGetPayload<{ select: typeof reservationSelect }>;

// What we send to pages and API clients (date as "YYYY-MM-DD")
export interface ReservationDto {
  id: string;
  reference: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  specialRequests: string;
  status: ReservationStatus;
  createdAt: string;
  table: { id: string; label: string; capacity: number };
  user: { id: string; name: string; email: string };
}

export function toReservationDto(row: ReservationRow): ReservationDto {
  return {
    id: row.id,
    reference: row.reference,
    name: row.name,
    phone: row.phone,
    email: row.email,
    date: fromDbDate(row.date),
    time: row.timeSlot,
    guests: row.guests,
    specialRequests: row.specialRequests,
    status: row.status,
    createdAt: row.createdAt.toISOString(),
    table: row.table,
    user: row.user,
  };
}

// ----- helpers -----

// "SNM-7K3Q9X": 6 characters, no look-alikes (0/O, 1/I). Generated on the SERVER.
function makeReference(): string {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let code = "";
  for (const byte of bytes) code += letters[byte % letters.length];
  return `SNM-${code}`;
}

function isUniqueViolation(error: unknown): error is Prisma.PrismaClientKnownRequestError {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
}

const LIVE: ReservationStatus[] = ["PENDING", "CONFIRMED"];

type Tx = Prisma.TransactionClient;

// Smallest active table that fits the party and is free for that date + slot.
async function findFreeTable(tx: Tx, args: { date: Date; timeSlot: string; guests: number; ignoreReservationId?: string }) {
  const tables = await tx.restaurantTable.findMany({
    where: { isActive: true, capacity: { gte: args.guests } },
    orderBy: [{ capacity: "asc" }, { label: "asc" }],
    select: { id: true, label: true, capacity: true },
  });
  if (tables.length === 0) {
    throw new HttpError(400, `We have no table that seats ${args.guests} guests. Please contact the restaurant.`, {
      guests: `We have no table that seats ${args.guests} guests. Please contact the restaurant.`,
    });
  }
  const busy = await tx.reservation.findMany({
    where: {
      date: args.date,
      timeSlot: args.timeSlot,
      holdsSlot: true,
      ...(args.ignoreReservationId ? { id: { not: args.ignoreReservationId } } : {}),
    },
    select: { tableId: true },
  });
  const busyIds = new Set(busy.map((b) => b.tableId));
  return tables.find((t) => !busyIds.has(t.id)) ?? null;
}

const SLOT_TAKEN = "No table is free for that time. Please choose another time slot or date.";

// ----- create -----

export async function createReservation(actor: Actor, input: ReservationInput) {
  const date = toDbDate(input.date);
  // A few attempts: if two people grab the last table at the same instant, the
  // database rejects the loser (P2002) and we retry; the next attempt either finds
  // another table or reports that the slot is full.
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await prisma.$transaction(async (tx) => {
        const table = await findFreeTable(tx, { date, timeSlot: input.time, guests: input.guests });
        if (!table) throw new HttpError(409, SLOT_TAKEN, { time: SLOT_TAKEN });
        return tx.reservation.create({
          data: {
            reference: makeReference(),
            userId: actor.id,
            tableId: table.id,
            name: input.name,
            phone: input.phone,
            email: input.email,
            date,
            timeSlot: input.time,
            guests: input.guests,
            specialRequests: input.specialRequests,
            status: "CONFIRMED",
            holdsSlot: true,
          },
          select: reservationSelect,
        });
      });
    } catch (error) {
      if (isUniqueViolation(error)) continue; // slot or reference collided: try again
      throw error;
    }
  }
  throw new HttpError(409, SLOT_TAKEN, { time: SLOT_TAKEN });
}

// ----- read -----

// Loads one reservation and checks who may see it.
//  404 = does not exist, 403 = exists but belongs to someone else.
export async function getReservationFor(actor: Actor, id: string) {
  const row = await prisma.reservation.findUnique({ where: { id }, select: reservationSelect });
  if (!row) throw new HttpError(404, "Reservation not found.");
  const mayView = row.user.id === actor.id || actor.role === "ADMIN" || actor.role === "STAFF";
  if (!mayView) throw new HttpError(403, "You do not have permission to access this reservation.");
  return row;
}

export interface ReservationListQuery {
  status?: ReservationStatus;
  date?: string;
  page: number;
  limit: number;
}

// Users see only their own reservations; admin and staff see everyone's.
export async function listReservations(actor: Actor, query: ReservationListQuery) {
  const where: Prisma.ReservationWhereInput = {
    ...(actor.role === "USER" ? { userId: actor.id } : {}),
    ...(query.status ? { status: query.status } : {}),
    ...(query.date ? { date: toDbDate(query.date) } : {}),
  };
  const [total, rows] = await Promise.all([
    prisma.reservation.count({ where }),
    prisma.reservation.findMany({
      where,
      select: reservationSelect,
      orderBy: [{ date: "desc" }, { timeSlot: "asc" }],
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    }),
  ]);
  return { items: rows.map(toReservationDto), total, page: query.page, limit: query.limit, pages: Math.max(1, Math.ceil(total / query.limit)) };
}

// ----- update (owner edits / reschedules) -----

export async function updateReservation(actor: Actor, id: string, input: ReservationInput) {
  const current = await getReservationFor(actor, id);
  // Only the owner or an admin may edit details (staff can only change status)
  if (current.user.id !== actor.id && actor.role !== "ADMIN") {
    throw new HttpError(403, "You do not have permission to change this reservation.");
  }
  if (!LIVE.includes(current.status) || fromDbDate(current.date) < getTodayIso()) {
    throw new HttpError(409, "Only upcoming reservations can be changed.");
  }
  const date = toDbDate(input.date);
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await prisma.$transaction(async (tx) => {
        // keep the same table when it is still free and big enough
        const sameSlot = fromDbDate(current.date) === input.date && current.timeSlot === input.time;
        const keep = sameSlot && current.table.capacity >= input.guests;
        const table = keep
          ? current.table
          : await findFreeTable(tx, { date, timeSlot: input.time, guests: input.guests, ignoreReservationId: id });
        if (!table) throw new HttpError(409, SLOT_TAKEN, { time: SLOT_TAKEN });
        return tx.reservation.update({
          where: { id },
          data: {
            tableId: table.id,
            name: input.name,
            phone: input.phone,
            email: input.email,
            date,
            timeSlot: input.time,
            guests: input.guests,
            specialRequests: input.specialRequests,
          },
          select: reservationSelect,
        });
      });
    } catch (error) {
      if (isUniqueViolation(error)) continue;
      throw error;
    }
  }
  throw new HttpError(409, SLOT_TAKEN, { time: SLOT_TAKEN });
}

// ----- status changes -----

// Owner may only cancel their own; admin/staff may set any status.
export async function setReservationStatus(actor: Actor, id: string, status: ReservationStatus) {
  const current = await getReservationFor(actor, id);
  const isOwner = current.user.id === actor.id;
  const isStaff = actor.role === "ADMIN" || actor.role === "STAFF";
  if (!isStaff && !(isOwner && status === "CANCELLED")) {
    throw new HttpError(403, "You can only cancel your own reservation.");
  }
  if (!isStaff && !LIVE.includes(current.status)) {
    throw new HttpError(409, "This reservation can no longer be changed.");
  }
  const live = LIVE.includes(status);
  try {
    return await prisma.reservation.update({
      where: { id },
      // cancelled / completed bookings release their table slot (holdsSlot = NULL);
      // re-opening one tries to take the slot back and fails if someone else has it
      data: { status, holdsSlot: live ? true : null },
      select: reservationSelect,
    });
  } catch (error) {
    if (isUniqueViolation(error)) throw new HttpError(409, "That table slot has been booked by someone else, so this reservation cannot be re-opened.");
    throw error;
  }
}

// ----- delete -----

export async function deleteReservation(actor: Actor, id: string) {
  const current = await getReservationFor(actor, id);
  const isOwner = current.user.id === actor.id;
  if (!isOwner && actor.role !== "ADMIN") throw new HttpError(403, "You do not have permission to delete this reservation.");
  await prisma.reservation.delete({ where: { id } });
  return current;
}

// ----- numbers for dashboards -----

export async function getReservationStats() {
  const today = toDbDate(getTodayIso());
  const [total, today_, pending, upcoming, users, dishes, tables] = await Promise.all([
    prisma.reservation.count(),
    prisma.reservation.count({ where: { date: today, holdsSlot: true } }),
    prisma.reservation.count({ where: { status: "PENDING" } }),
    prisma.reservation.count({ where: { date: { gte: today }, holdsSlot: true } }),
    prisma.user.count(),
    prisma.menuItem.count(),
    prisma.restaurantTable.count(),
  ]);
  return { total, today: today_, pending, upcoming, users, dishes, tables };
}

export { MAX_GUESTS };

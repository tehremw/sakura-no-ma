// Seed script: `npx prisma db seed`. Safe to run many times (everything is upserted).
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { categories, categoryImages } from "../data/menu";
import { seedDishes } from "./seed-data";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

const accounts = [
  { name: "Admin", email: "admin@test.com", password: "Admin@123", role: "ADMIN" },
  { name: "Test User", email: "user@test.com", password: "User@123", role: "USER" },
  { name: "Floor Staff", email: "staff@test.com", password: "Staff@123", role: "STAFF" },
] as const;

const tables = [
  ["T1", 2], ["T2", 2], ["T3", 2], ["T4", 4], ["T5", 4], ["T6", 4], ["T7", 6], ["T8", 6], ["T9", 8], ["T10", 10],
] as const;

function isoPlus(days: number): Date {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + days);
  return new Date(d.toISOString().slice(0, 10) + "T00:00:00.000Z");
}

async function main() {
  // users (bcrypt cost 12). The password is only re-hashed when the user is first created.
  for (const a of accounts) {
    const existing = await prisma.user.findUnique({ where: { email: a.email }, select: { id: true } });
    if (existing) {
      await prisma.user.update({ where: { email: a.email }, data: { role: a.role, failedLogins: 0, lockedUntil: null } });
    } else {
      await prisma.user.create({ data: { name: a.name, email: a.email, role: a.role, passwordHash: await bcrypt.hash(a.password, 12) } });
    }
  }

  // categories + the 18 dishes
  const categoryIds = new Map<string, string>();
  for (const [index, name] of categories.entries()) {
    const c = await prisma.category.upsert({
      where: { name },
      create: { name, position: index, imageUrl: categoryImages[name] },
      update: { position: index, imageUrl: categoryImages[name] },
    });
    categoryIds.set(name, c.id);
  }
  for (const [index, dish] of seedDishes.entries()) {
    const data = {
      name: dish.name, japaneseName: dish.japaneseName, description: dish.description, price: dish.price,
      image: dish.image, ingredients: dish.ingredients, isVegetarian: dish.isVegetarian, isPopular: dish.isPopular,
      position: (index + 1) * 10, categoryId: categoryIds.get(dish.category)!,
    };
    await prisma.menuItem.upsert({ where: { slug: dish.id }, create: { slug: dish.id, ...data }, update: data });
  }

  // tables
  for (const [label, capacity] of tables) {
    await prisma.restaurantTable.upsert({ where: { label }, create: { label, capacity }, update: { capacity } });
  }

  // sample reservations (fixed references so re-running does not duplicate them)
  const user = await prisma.user.findUniqueOrThrow({ where: { email: "user@test.com" } });
  const t = Object.fromEntries((await prisma.restaurantTable.findMany()).map((x) => [x.label, x.id]));
  const samples = [
    { reference: "SNM-SEED01", table: "T1", day: 1, time: "7:00 PM", guests: 2, status: "CONFIRMED" },
    { reference: "SNM-SEED02", table: "T4", day: 1, time: "8:00 PM", guests: 4, status: "PENDING" },
    { reference: "SNM-SEED03", table: "T7", day: 2, time: "1:00 PM", guests: 6, status: "CONFIRMED" },
    { reference: "SNM-SEED04", table: "T2", day: 3, time: "9:00 PM", guests: 2, status: "CANCELLED" },
    { reference: "SNM-SEED05", table: "T9", day: 5, time: "6:00 PM", guests: 8, status: "CONFIRMED" },
  ] as const;
  for (const s of samples) {
    const live = s.status === "CONFIRMED" || s.status === "PENDING";
    await prisma.reservation.upsert({
      where: { reference: s.reference },
      update: {},
      create: {
        reference: s.reference, userId: user.id, tableId: t[s.table], name: "Test User", phone: "03001234567",
        email: "user@test.com", date: isoPlus(s.day), timeSlot: s.time, guests: s.guests, status: s.status,
        holdsSlot: live ? true : null, specialRequests: "",
      },
    });
  }

  const counts = await Promise.all([prisma.user.count(), prisma.category.count(), prisma.menuItem.count(), prisma.restaurantTable.count(), prisma.reservation.count()]);
  console.log(`Seeded: ${counts[0]} users, ${counts[1]} categories, ${counts[2]} dishes, ${counts[3]} tables, ${counts[4]} reservations (${counts.reduce((a, b) => a + b, 0)} records)`);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());

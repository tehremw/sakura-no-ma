// ONE shared PrismaClient for the whole app (Prisma 7 + PostgreSQL driver adapter).
// In development Next.js reloads modules often; keeping the client on globalThis
// stops us from opening a new database connection pool on every reload.
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient(): PrismaClient {
  // The running app always uses DATABASE_URL (may be a pooled connection).
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

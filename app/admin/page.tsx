import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { requirePageActor } from "@/lib/authz";
import { getReservationStats } from "@/lib/services/reservations";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminPage() {
  await requirePageActor("/admin", "ADMIN"); // checked again here, not only in the layout
  const stats = await getReservationStats();
  const cards = [
    ["Reservations today", stats.today],
    ["Upcoming reservations", stats.upcoming],
    ["Awaiting confirmation", stats.pending],
    ["All reservations", stats.total],
    ["Dishes on the menu", stats.dishes],
    ["Tables", stats.tables],
    ["Registered users", stats.users],
  ] as const;
  return (
    <div className="min-h-[70vh]">
      <PageHero eyebrow="管理 · Admin" title="Restaurant overview" subtitle="Live numbers from the database." />
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-10 sm:py-16">
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(([label, value]) => (
            <div key={label} className="rounded-3xl border border-[#F3D5DC] bg-white p-6 shadow-[0_8px_24px_rgba(232,111,138,0.06)]">
              <dt className="eyebrow">{label}</dt>
              <dd className="mt-3 font-display text-5xl text-[#36242B]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

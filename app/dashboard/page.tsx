import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ReservationCard from "@/components/ReservationCard";
import ConfirmActionForm from "@/components/ConfirmActionForm";
import ButtonLink from "@/components/ButtonLink";
import MenuAssistant from "@/components/MenuAssistant";
import { smallButtonClass } from "@/components/formStyles";
import { cancelReservationAction } from "@/app/actions/reservations";
import { requirePageActor } from "@/lib/authz";
import { getTodayIso } from "@/lib/dates";
import { listReservations } from "@/lib/services/reservations";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "My dashboard" };

// Server Component: reads the logged-in user's own data straight from the database
export default async function DashboardPage() {
  const actor = await requirePageActor("/dashboard"); // session + role checked on the server
  const { items: reservations } = await listReservations({ ...actor, role: "USER" }, { page: 1, limit: 50 }); // always "own" view here
  const favourites = await prisma.favourite.findMany({
    where: { userId: actor.id },
    orderBy: { createdAt: "desc" },
    select: { menuItem: { select: { slug: true, name: true, japaneseName: true, price: true } } },
  });
  const today = getTodayIso();
  const upcoming = reservations.filter((r) => (r.status === "PENDING" || r.status === "CONFIRMED") && r.date >= today);
  const past = reservations.filter((r) => !upcoming.includes(r));

  return (
    <div className="min-h-[70vh]">
      <PageHero eyebrow="マイページ · Your page" title={`Welcome, ${actor.name.split(" ")[0]}`} subtitle="Your reservations and saved dishes in one place." />
      <div className="mx-auto max-w-7xl space-y-14 px-5 py-10 sm:px-10 sm:py-16">
        <section aria-labelledby="upcoming">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="upcoming" className="font-display text-3xl font-medium text-[#36242B]">Upcoming reservations</h2>
            <ButtonLink href="/reservation">Reserve a table</ButtonLink>
          </div>
          {upcoming.length === 0 ? (
            <p className="rounded-3xl border border-[#F3D5DC] bg-white p-6 text-sm text-[#7A5C66]">You have no upcoming reservations yet.</p>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {upcoming.map((r) => (
                <ReservationCard key={r.id} reservation={r}>
                  <Link href={`/dashboard/reservations/${r.id}`} className={smallButtonClass}>Edit / reschedule</Link>
                  <ConfirmActionForm action={cancelReservationAction} fields={{ id: r.id }} label="Cancel" confirmLabel="Yes, cancel it" />
                </ReservationCard>
              ))}
            </div>
          )}
        </section>

        {past.length > 0 && (
          <section aria-labelledby="past">
            <h2 id="past" className="mb-6 font-display text-3xl font-medium text-[#36242B]">Past and cancelled</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {past.map((r) => <ReservationCard key={r.id} reservation={r} />)}
            </div>
          </section>
        )}

        <section aria-labelledby="favs">
          <h2 id="favs" className="mb-6 font-display text-3xl font-medium text-[#36242B]">My favourite dishes</h2>
          {favourites.length === 0 ? (
            <p className="rounded-3xl border border-[#F3D5DC] bg-white p-6 text-sm text-[#7A5C66]">
              No favourites yet. Tap the heart on any dish in <Link href="/menu" className="font-semibold text-[#A63D56] hover:underline">the menu</Link>.
            </p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {favourites.map(({ menuItem }) => (
                <li key={menuItem.slug}>
                  <Link href={`/menu/${menuItem.slug}`} className="block rounded-2xl border border-[#F3D5DC] bg-white p-4 transition-colors hover:border-[#E86F8A] hover:bg-[#FCEEF1]">
                    <span className="block font-display text-lg text-[#36242B]">{menuItem.name}</span>
                    <span className="text-xs text-[#7A5C66]">{menuItem.japaneseName} · Rs. {menuItem.price.toLocaleString("en-US")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="assistant">
          <h2 id="assistant" className="mb-6 font-display text-3xl font-medium text-[#36242B]">Ask about the menu</h2>
          <MenuAssistant />
        </section>
      </div>
    </div>
  );
}

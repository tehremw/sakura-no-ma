import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ReservationCard from "@/components/ReservationCard";
import ReservationStatusForm from "@/components/ReservationStatusForm";
import { requirePageActor } from "@/lib/authz";
import { getTodayIso, isRealIsoDate } from "@/lib/dates";
import { listReservations } from "@/lib/services/reservations";

export const metadata: Metadata = { title: "Staff · Today's bookings" };

// Staff (host / floor) see one day of reservations and can change their status.
// They cannot edit the menu, tables or users (those are admin-only).
export default async function StaffPage({ searchParams }: { searchParams: Promise<{ date?: string }> }) {
  const actor = await requirePageActor("/staff", "STAFF", "ADMIN");
  const { date: requested } = await searchParams;
  const date = requested && isRealIsoDate(requested) ? requested : getTodayIso();
  const { items } = await listReservations(actor, { date, page: 1, limit: 50 });
  const sorted = [...items].sort((a, b) => a.time.localeCompare(b.time, undefined, { numeric: true }));
  return (
    <div className="min-h-[70vh]">
      <PageHero eyebrow="スタッフ · Floor staff" title={date === getTodayIso() ? "Today's bookings" : `Bookings for ${date}`} subtitle="Seat guests and update each booking's status." />
      <div className="mx-auto max-w-5xl space-y-4 px-5 py-10 sm:px-10 sm:py-16">
        <form className="flex flex-wrap items-end gap-3" action="/staff">
          <label className="text-[10px] font-bold uppercase tracking-[.14em] text-[#7A5C66]" htmlFor="date">Other day</label>
          <input id="date" name="date" type="date" defaultValue={date} className="min-h-10 rounded-2xl border border-[#F3D5DC] bg-white px-3 text-sm" />
          <button className="inline-flex min-h-10 items-center rounded-full border border-[#F3D5DC] bg-white px-4 text-[10px] font-bold uppercase tracking-[.12em] hover:bg-[#FCEEF1]">Show</button>
          <Link href="/staff" className="text-sm font-semibold text-[#A63D56] hover:underline">Today</Link>
        </form>
        {sorted.map((r) => (
          <ReservationCard key={r.id} reservation={r} showGuest>
            <ReservationStatusForm id={r.id} status={r.status} />
          </ReservationCard>
        ))}
        {sorted.length === 0 && <p className="rounded-3xl border border-[#F3D5DC] bg-white p-6 text-sm text-[#7A5C66]">No bookings for this day.</p>}
      </div>
    </div>
  );
}

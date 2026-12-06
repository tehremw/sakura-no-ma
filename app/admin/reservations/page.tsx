import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ReservationCard from "@/components/ReservationCard";
import ReservationStatusForm from "@/components/ReservationStatusForm";
import ConfirmActionForm from "@/components/ConfirmActionForm";
import { deleteReservationAction } from "@/app/actions/reservations";
import { requirePageActor } from "@/lib/authz";
import { listReservations } from "@/lib/services/reservations";

export const metadata: Metadata = { title: "Admin · Reservations" };

export default async function AdminReservationsPage({ searchParams }: { searchParams: Promise<{ page?: string; status?: string }> }) {
  const actor = await requirePageActor("/admin/reservations", "ADMIN");
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const status = ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"].includes(sp.status ?? "") ? (sp.status as "PENDING") : undefined;
  const result = await listReservations(actor, { page, limit: 10, status });
  return (
    <div className="min-h-[70vh]">
      <PageHero eyebrow="予約 · Reservations" title="All reservations" subtitle={`${result.total} in total`} />
      <div className="mx-auto max-w-7xl space-y-4 px-5 py-10 sm:px-10 sm:py-16">
        <p className="flex flex-wrap gap-2 text-xs">
          {[undefined, "PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"].map((s) => (
            <Link key={s ?? "all"} href={s ? `?status=${s}` : "?"} className={`rounded-full border px-3 py-1.5 font-semibold uppercase tracking-[.12em] ${status === s ? "border-[#E86F8A] bg-[#FCEEF1] text-[#A63D56]" : "border-[#F3D5DC] bg-white text-[#7A5C66]"}`}>{s ? s.toLowerCase() : "all"}</Link>
          ))}
        </p>
        {result.items.map((r) => (
          <ReservationCard key={r.id} reservation={r} showGuest>
            <ReservationStatusForm id={r.id} status={r.status} />
            <ConfirmActionForm action={deleteReservationAction} fields={{ id: r.id }} label="Delete" confirmLabel="Yes, delete" />
          </ReservationCard>
        ))}
        {result.items.length === 0 && <p className="rounded-3xl border border-[#F3D5DC] bg-white p-6 text-sm text-[#7A5C66]">No reservations match.</p>}
        <p className="flex items-center gap-4 pt-2 text-sm text-[#7A5C66]">
          {page > 1 && <Link className="font-semibold text-[#A63D56] hover:underline" href={`?page=${page - 1}${status ? `&status=${status}` : ""}`}>← Newer</Link>}
          <span>Page {result.page} of {result.pages}</span>
          {page < result.pages && <Link className="font-semibold text-[#A63D56] hover:underline" href={`?page=${page + 1}${status ? `&status=${status}` : ""}`}>Older →</Link>}
        </p>
      </div>
    </div>
  );
}

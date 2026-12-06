// One reservation shown as a card. Pure display; the buttons passed in decide what can be done.
import StatusBadge from "@/components/StatusBadge";
import { formatDate } from "@/lib/format";
import type { ReservationDto } from "@/lib/services/reservations";

export default function ReservationCard({ reservation, children, showGuest = false }: { reservation: ReservationDto; children?: React.ReactNode; showGuest?: boolean }) {
  return (
    <article className="rounded-3xl border border-[#F3D5DC] bg-white p-5 shadow-[0_8px_24px_rgba(232,111,138,0.06)] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow">{reservation.reference}</p>
          <p className="mt-2 font-display text-2xl text-[#36242B]">
            {formatDate(reservation.date)} · {reservation.time}
          </p>
          <p className="mt-1 text-sm text-[#7A5C66]">
            {reservation.guests} {reservation.guests === 1 ? "guest" : "guests"} · Table {reservation.table.label}
            {showGuest && ` · ${reservation.name} (${reservation.user.email})`}
          </p>
          {reservation.specialRequests && <p className="mt-2 text-sm text-[#7A5C66]">“{reservation.specialRequests}”</p>}
        </div>
        <StatusBadge status={reservation.status} />
      </div>
      {children && <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#F3D5DC] pt-4">{children}</div>}
    </article>
  );
}

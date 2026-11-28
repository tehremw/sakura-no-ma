import { formatDate } from "@/lib/format";
import type { Booking } from "@/types/reservation";

interface ReservationSummaryProps {
  booking: Booking;
  onNewBooking: () => void; // called when the visitor wants to book again
}

// The confirmation card. "confirm-in" makes it fade and slide up when it appears.
export default function ReservationSummary({ booking, onNewBooking }: ReservationSummaryProps) {
  const rows = [
    { label: "Name", value: booking.name, tabular: false },
    { label: "Date", value: formatDate(booking.date), tabular: true },
    { label: "Time", value: booking.time, tabular: true },
    { label: "Guests", value: String(booking.guests), tabular: true },
    { label: "Special requests", value: booking.specialRequests.trim() || "None", tabular: false },
  ];

  return (
    <section
      role="status"
      className="relative min-w-0 overflow-hidden rounded-3xl border-2 border-[#F3D5DC] bg-white p-5 shadow-[0_12px_32px_rgba(232,111,138,0.08)] motion-safe:animate-confirm-in sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-dashed border-[#F7B9C8] pb-5">
        <div className="min-w-0">
          <p className="eyebrow mb-2 inline-flex items-center gap-2 rounded-full bg-[#FCEEF1] px-3 py-1.5">
            <span aria-hidden="true">✿</span>
            桜の間 · Kyoto
          </p>
          <h2 className="font-display text-2xl font-medium leading-tight text-[#36242B] sm:text-3xl">
            Your table is reserved
          </h2>
        </div>
        <span className="relative inline-flex h-14 w-14 shrink-0 rotate-[-8deg] items-center justify-center rounded-full border-2 border-[#E86F8A] bg-[#FFF9FA] text-center text-[8px] font-semibold uppercase leading-tight tracking-[.08em] text-[#A63D56]">
          <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-1 h-10 w-10 text-[#F7B9C8]" fill="currentColor">
            <circle cx="24" cy="10" r="7" />
            <circle cx="37" cy="20" r="7" />
            <circle cx="32" cy="35" r="7" />
            <circle cx="16" cy="35" r="7" />
            <circle cx="11" cy="20" r="7" />
          </svg>
          <span className="relative z-10">予約<br />確定</span>
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-[#7A5C66]">
        Keep this booking reference for your visit.
      </p>

      <p className="tabular-nums mt-5 inline-block max-w-full break-all border border-[#F3D5DC] bg-[#FCEEF1] px-4 py-2 font-mono text-lg font-semibold tracking-[.12em] text-[#A63D56]">
        {booking.reference}
      </p>

      <div aria-hidden="true" className="my-5 border-t-2 border-dashed border-[#F7B9C8]" />
      <dl className="divide-y divide-[#F3D5DC]">
        {rows.map((row) => (
          <div key={row.label} className="flex min-w-0 justify-between gap-4 py-3">
            <dt className="shrink-0 text-[10px] font-semibold uppercase tracking-[.12em] text-[#7A5C66]">
              {row.label}
            </dt>
            <dd
              className={`min-w-0 max-w-[68%] break-words text-right text-sm text-[#36242B] ${
                row.tabular ? "tabular-nums" : ""
              }`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <button
        type="button"
        onClick={onNewBooking}
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[#36242B] px-6 py-3 text-[10px] font-semibold uppercase tracking-[.14em] text-[#36242B] transition-colors hover:bg-[#FCEEF1] sm:w-auto"
      >
        Make another booking
      </button>
    </section>
  );
}

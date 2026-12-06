import type { Metadata } from "next";
import { requirePageActor } from "@/lib/authz";
import ReservationForm from "@/components/ReservationForm";

export const metadata: Metadata = {
  title: "Reserve a Table",
  description:
    "Reserve a table at Sakura no Ma. Choose a date, time and number of guests and receive an instant booking confirmation.",
};

const notes = [
  "Your table will be held for 15 minutes after your booking time.",
  "For parties larger than 10, please contact the restaurant directly.",
  "Let us know about allergies or special requests in the notes field.",
];

export default async function ReservationPage() {
  await requirePageActor("/reservation"); // second layer after proxy.ts: must be logged in
  return (
    <div className="min-h-[70vh]">
      <section className="rounded-b-[2rem] border-b border-[#F3D5DC] bg-[#FCEEF1]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
          <p className="eyebrow mb-3">お席のご予約 · Reservations</p>
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-tight tracking-[-.02em] text-[#36242B] sm:text-5xl">
            A place at our table
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#7A5C66] sm:text-base">
            Tell us when you&apos;d like to visit. We&apos;ll take care of the rest.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-10 sm:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-14">
          <aside className="min-w-0">
            <p className="eyebrow mb-3">Before you arrive</p>
            <h2 className="font-display text-3xl font-medium leading-tight text-[#36242B] sm:text-4xl">
              A little room to settle in
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-[#7A5C66]">
              We prepare each visit with care. Share the details of your party, and
              we&apos;ll have a place ready when you arrive.
            </p>

            <div className="mt-8 rounded-3xl border border-[#F3D5DC] bg-white p-5 shadow-[0_8px_24px_rgba(232,111,138,0.06)] sm:p-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#FCEEF1] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#A63D56]">
                <span aria-hidden="true">✿</span>
                A few notes
              </p>
              <ul className="mt-5 space-y-4">
                {notes.map((note, index) => (
                  <li key={note} className="flex min-w-0 gap-4 text-sm leading-6 text-[#7A5C66]">
                    <span className="shrink-0 font-display text-lg text-[#A63D56]">
                      0{index + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="rounded-2xl border border-[#F3D5DC] bg-white p-4">
                <h3 className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#7A5C66]">
                  Opening hours
                </h3>
                <p className="tabular-nums mt-3 text-sm leading-7 text-[#36242B]">
                  Monday – Friday<br />
                  12:00 PM – 10:00 PM<br />
                  Saturday – Sunday<br />
                  12:00 PM – 11:00 PM
                </p>
              </div>
              <div className="rounded-2xl border border-[#F3D5DC] bg-white p-4">
                <h3 className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#7A5C66]">
                  Find us
                </h3>
                <address className="mt-3 text-sm leading-7 text-[#36242B] not-italic">
                  Nakagyo Ward<br />
                  Kyoto, Japan
                </address>
              </div>
            </div>
          </aside>

          <section aria-labelledby="reservation-form-heading" className="min-w-0">
            <div className="mb-5">
              <p className="eyebrow mb-2">Your visit · 01</p>
              <h2
                id="reservation-form-heading"
                className="font-display text-3xl font-medium leading-tight text-[#36242B] sm:text-4xl"
              >
                Reservation details
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#7A5C66]">
                Fields marked by an error message need another look.
              </p>
            </div>
            <ReservationForm />
          </section>
        </div>
      </div>
    </div>
  );
}

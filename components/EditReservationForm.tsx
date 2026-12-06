"use client";
// Reschedule form on /dashboard/reservations/[id]. Same fields and styles as the booking form.
import { useActionState } from "react";
import { updateReservationAction } from "@/app/actions/reservations";
import { idleState } from "@/lib/actionState";
import { TIME_SLOTS, MAX_GUESTS } from "@/data/reservation";
import FormField from "@/components/FormField";
import SubmitButton from "@/components/SubmitButton";
import { cardClass, inputClass } from "@/components/formStyles";
import { getTodayIso } from "@/lib/validateReservation";
import type { ReservationDto } from "@/lib/services/reservations";

export default function EditReservationForm({ reservation }: { reservation: Pick<ReservationDto, "id" | "name" | "phone" | "email" | "date" | "time" | "guests" | "specialRequests"> }) {
  const [state, formAction] = useActionState(updateReservationAction, idleState);
  const errors = state.errors ?? {};
  const v = (key: string, fallback: string | number) => state.values?.[key] ?? String(fallback);
  const input = (name: string, label: string, type: string, fallback: string | number, extra: object = {}) => (
    <FormField label={label} htmlFor={name} error={errors[name]}>
      <input id={name} name={name} type={type} defaultValue={v(name, fallback)} aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${name}-error` : undefined} className={inputClass(Boolean(errors[name]))} {...extra} />
    </FormField>
  );
  return (
    <form action={formAction} noValidate className={cardClass}>
      <input type="hidden" name="id" value={reservation.id} />
      {input("name", "Full name", "text", reservation.name)}
      <div className="grid gap-5 sm:grid-cols-2">
        {input("phone", "Phone", "tel", reservation.phone)}
        {input("email", "Email", "email", reservation.email)}
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        {input("date", "Date", "date", reservation.date, { min: getTodayIso() })}
        <FormField label="Time slot" htmlFor="time" error={errors.time}>
          <select id="time" name="time" defaultValue={v("time", reservation.time)} className={inputClass(Boolean(errors.time))}>
            {TIME_SLOTS.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
          </select>
        </FormField>
        {input("guests", "Guests", "number", reservation.guests, { min: 1, max: MAX_GUESTS })}
      </div>
      <FormField label="Special requests (optional)" htmlFor="specialRequests" error={errors.specialRequests}>
        <textarea id="specialRequests" name="specialRequests" rows={3} defaultValue={v("specialRequests", reservation.specialRequests)} className={inputClass(Boolean(errors.specialRequests))} />
      </FormField>
      {state.message && (
        <p role={state.ok ? "status" : "alert"} className={`text-sm font-semibold ${state.ok ? "text-[#42684D]" : "text-[#A63D56]"}`}>{state.message}</p>
      )}
      <SubmitButton pendingText="Saving…">Save changes</SubmitButton>
    </form>
  );
}

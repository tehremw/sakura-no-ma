"use client";
// Dropdown + button for admin/staff to change a reservation's status.
import { useActionState } from "react";
import { setReservationStatusAction } from "@/app/actions/reservations";
import { idleState } from "@/lib/actionState";
import SubmitButton from "@/components/SubmitButton";
import { inputClass, smallButtonClass } from "@/components/formStyles";

const STATUSES = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"] as const;

export default function ReservationStatusForm({ id, status }: { id: string; status: string }) {
  const [state, formAction] = useActionState(setReservationStatusAction, idleState);
  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <label className="sr-only" htmlFor={`status-${id}`}>Status</label>
      <select id={`status-${id}`} name="status" defaultValue={status} className={`${inputClass(false)} !min-h-9 !w-auto !py-1.5 text-xs`}>
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s.toLowerCase()}</option>
        ))}
      </select>
      <SubmitButton pendingText="Saving…" className={smallButtonClass}>Update</SubmitButton>
      {state.message && (
        <p role={state.ok ? "status" : "alert"} className={`basis-full text-xs font-semibold ${state.ok ? "text-[#42684D]" : "text-[#A63D56]"}`}>{state.message}</p>
      )}
    </form>
  );
}

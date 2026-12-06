"use client";
// Admin forms for restaurant tables: add a table, edit a row.
import { useActionState } from "react";
import { createTableAction, updateTableAction } from "@/app/actions/admin";
import { idleState } from "@/lib/actionState";
import SubmitButton from "@/components/SubmitButton";
import { inputClass, smallButtonClass } from "@/components/formStyles";

function Message({ ok, message, errors }: { ok: boolean; message?: string; errors?: Record<string, string> }) {
  const text = message && !(errors && Object.keys(errors).length) ? message : errors ? Object.values(errors)[0] : undefined;
  if (!text) return null;
  return <p role={ok ? "status" : "alert"} className={`basis-full text-xs font-semibold ${ok ? "text-[#42684D]" : "text-[#A63D56]"}`}>{text}</p>;
}

export function NewTableForm() {
  const [state, formAction] = useActionState(createTableAction, idleState);
  return (
    <form action={formAction} className="flex flex-wrap items-end gap-3 rounded-3xl border border-[#F3D5DC] bg-white p-5">
      <div><label htmlFor="new-label" className="mb-2 block text-[10px] font-bold uppercase tracking-[.14em] text-[#7A5C66]">Label</label>
        <input id="new-label" name="label" required className={`${inputClass(false)} !w-32`} placeholder="T11" /></div>
      <div><label htmlFor="new-capacity" className="mb-2 block text-[10px] font-bold uppercase tracking-[.14em] text-[#7A5C66]">Seats</label>
        <input id="new-capacity" name="capacity" type="number" min={1} max={20} required className={`${inputClass(false)} !w-28`} defaultValue={2} /></div>
      <label className="inline-flex min-h-12 items-center gap-2 text-sm text-[#36242B]"><input type="checkbox" name="isActive" defaultChecked className="h-4 w-4 accent-[#E86F8A]" /> Active</label>
      <SubmitButton pendingText="Adding…">Add table</SubmitButton>
      <Message ok={state.ok} message={state.message} errors={state.errors} />
    </form>
  );
}

export function TableRowForm({ table }: { table: { id: string; label: string; capacity: number; isActive: boolean } }) {
  const [state, formAction] = useActionState(updateTableAction, idleState);
  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={table.id} />
      <input aria-label="Label" name="label" defaultValue={table.label} className={`${inputClass(false)} !min-h-9 !w-20 !py-1.5 text-xs`} />
      <input aria-label="Seats" name="capacity" type="number" min={1} max={20} defaultValue={table.capacity} className={`${inputClass(false)} !min-h-9 !w-20 !py-1.5 text-xs`} />
      <label className="inline-flex items-center gap-1 text-xs text-[#36242B]"><input type="checkbox" name="isActive" defaultChecked={table.isActive} className="h-4 w-4 accent-[#E86F8A]" /> Active</label>
      <SubmitButton pendingText="Saving…" className={smallButtonClass}>Save</SubmitButton>
      <Message ok={state.ok} message={state.message} errors={state.errors} />
    </form>
  );
}

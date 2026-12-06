"use client";
import { useActionState } from "react";
import { updateUserRoleAction } from "@/app/actions/admin";
import { idleState } from "@/lib/actionState";
import SubmitButton from "@/components/SubmitButton";
import { inputClass, smallButtonClass } from "@/components/formStyles";

export default function UserRoleForm({ id, role, disabled }: { id: string; role: string; disabled?: boolean }) {
  const [state, formAction] = useActionState(updateUserRoleAction, idleState);
  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <label className="sr-only" htmlFor={`role-${id}`}>Role</label>
      <select id={`role-${id}`} name="role" defaultValue={role} disabled={disabled} className={`${inputClass(false)} !min-h-9 !w-auto !py-1.5 text-xs`}>
        <option value="USER">user</option><option value="STAFF">staff</option><option value="ADMIN">admin</option>
      </select>
      {!disabled && <SubmitButton pendingText="Saving…" className={smallButtonClass}>Set role</SubmitButton>}
      {state.message && <p role={state.ok ? "status" : "alert"} className={`basis-full text-xs font-semibold ${state.ok ? "text-[#42684D]" : "text-[#A63D56]"}`}>{state.message}</p>}
    </form>
  );
}

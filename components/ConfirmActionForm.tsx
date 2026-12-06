"use client";
// A button that runs a Server Action after a second "are you sure?" click.
// Used for cancel / delete. Shows the server's message if the action fails.
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { idleState, type FormState } from "@/lib/actionState";
import { dangerButtonClass, smallButtonClass } from "@/components/formStyles";

interface Props {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  fields: Record<string, string>; // hidden inputs, e.g. { id: "..." }
  label: string; // first button, e.g. "Cancel"
  confirmLabel?: string; // second button, e.g. "Yes, cancel"
}

function ConfirmButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={dangerButtonClass}>
      {pending ? "Working…" : label}
    </button>
  );
}

export default function ConfirmActionForm({ action, fields, label, confirmLabel = "Yes, continue" }: Props) {
  const [state, formAction] = useActionState(action, idleState);
  const [armed, setArmed] = useState(false);

  if (!armed) {
    return (
      <div>
        <button type="button" onClick={() => setArmed(true)} className={dangerButtonClass}>
          {label}
        </button>
        {state.message && !state.ok && <p role="alert" className="mt-2 text-xs font-semibold text-[#A63D56]">{state.message}</p>}
        {state.ok && state.message && <p role="status" className="mt-2 text-xs font-semibold text-[#42684D]">{state.message}</p>}
      </div>
    );
  }
  return (
    <form action={formAction} onSubmit={() => setArmed(false)} className="flex flex-wrap items-center gap-2">
      {Object.entries(fields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <ConfirmButton label={confirmLabel} />
      <button type="button" onClick={() => setArmed(false)} className={smallButtonClass}>
        Keep it
      </button>
    </form>
  );
}

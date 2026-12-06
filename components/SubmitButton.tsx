"use client";
// Submit button with a pending state (useFormStatus). It looks exactly like the
// A3 "Reserve my table" button; while the Server Action runs it is disabled and
// shows the "pending" text.
import { useFormStatus } from "react-dom";

interface SubmitButtonProps {
  children: React.ReactNode;
  pendingText?: string;
  className?: string;
}

export const primaryButtonClass =
  "inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#E86F8A] px-6 py-3 text-[10px] font-bold uppercase tracking-[.14em] text-[#36242B] shadow-[0_6px_20px_rgba(232,111,138,0.22)] transition-colors hover:bg-[#B74460] hover:text-white disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto";

export default function SubmitButton({ children, pendingText = "Please wait…", className }: SubmitButtonProps) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} aria-busy={pending} className={className ?? primaryButtonClass}>
      {pending ? pendingText : children}
    </button>
  );
}

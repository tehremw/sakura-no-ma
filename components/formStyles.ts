// Same input styling as the A3 ReservationForm (copied so that file stays untouched).
export function inputClass(hasError: boolean): string {
  return `min-h-12 w-full min-w-0 rounded-2xl border bg-white px-4 py-3 text-sm text-[#36242B] transition-colors focus:border-[#E86F8A] focus:outline-none focus:ring-2 focus:ring-[#E86F8A]/30 ${
    hasError ? "border-[#A63D56]" : "border-[#F3D5DC]"
  }`;
}

export const cardClass = "min-w-0 space-y-5 rounded-3xl border border-[#F3D5DC] bg-white p-5 sm:p-7";
export const smallButtonClass =
  "inline-flex min-h-9 items-center justify-center rounded-full border border-[#F3D5DC] bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[.12em] text-[#36242B] transition-colors hover:border-[#E86F8A] hover:bg-[#FCEEF1] disabled:cursor-not-allowed disabled:opacity-60";
export const dangerButtonClass =
  "inline-flex min-h-9 items-center justify-center rounded-full border border-[#A63D56] bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[.12em] text-[#A63D56] transition-colors hover:bg-[#A63D56] hover:text-white disabled:cursor-not-allowed disabled:opacity-60";

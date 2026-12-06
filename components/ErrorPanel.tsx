"use client";
// Friendly error card used by every error.tsx. It never prints error.message or
// the stack; only the short "digest" id so support can find the server log line.
import ButtonLink from "@/components/ButtonLink";

export default function ErrorPanel({ error, reset, area }: { error: Error & { digest?: string }; reset: () => void; area: string }) {
  return (
    <div className="mx-auto flex min-h-[55vh] max-w-7xl items-center px-6 py-12 sm:px-10 sm:py-20">
      <div className="w-full rounded-3xl border border-[#F3D5DC] bg-white p-6 shadow-[0_12px_32px_rgba(232,111,138,0.08)] sm:p-10">
        <p className="eyebrow mb-4">A small hiccup</p>
        <h1 className="font-display text-4xl font-medium leading-tight tracking-[-.02em] text-[#36242B] sm:text-5xl">
          We couldn&apos;t load {area}.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-[#7A5C66] sm:text-base">
          Something went wrong on our side. Please try again in a moment.
          {error.digest && <span className="mt-2 block text-xs">Reference: {error.digest}</span>}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#E86F8A] bg-[#E86F8A] px-6 py-3.5 text-[10px] font-bold uppercase tracking-[.13em] text-[#36242B] transition-colors hover:border-[#B74460] hover:bg-[#B74460] hover:text-white">
            Try again
          </button>
          <ButtonLink href="/" variant="outline">Back to Home</ButtonLink>
        </div>
      </div>
    </div>
  );
}

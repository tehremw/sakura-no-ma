import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";

export const metadata: Metadata = { title: "Access denied" };

// proxy.ts rewrites to this page with status 403 when a user opens an area their role may not use
export default function ForbiddenPage() {
  return (
    <div className="mx-auto flex min-h-[55vh] max-w-7xl items-center px-6 py-12 sm:px-10 sm:py-20">
      <div className="w-full rounded-3xl border border-[#F3D5DC] bg-white p-6 shadow-[0_12px_32px_rgba(232,111,138,0.08)] sm:p-10">
        <p aria-hidden="true" className="font-display text-8xl font-medium leading-none tracking-[-.06em] text-[#F7B9C8] sm:text-9xl">403</p>
        <p className="eyebrow mb-4 mt-4">Staff only</p>
        <h1 className="font-display text-4xl font-medium leading-tight tracking-[-.02em] text-[#36242B] sm:text-5xl">This room is not open to you.</h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-[#7A5C66] sm:text-base">Your account does not have permission to open this page.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="/dashboard" variant="outline">My dashboard</ButtonLink>
          <ButtonLink href="/">Back to Home</ButtonLink>
        </div>
      </div>
    </div>
  );
}

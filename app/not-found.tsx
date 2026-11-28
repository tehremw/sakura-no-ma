import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";

export const metadata: Metadata = {
  title: "Page not found",
  description: "We could not find the page you were looking for at Sakura no Ma.",
};

// Shown for any unknown URL, and when notFound() is called for an unknown dish id
export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[55vh] max-w-7xl items-center px-6 py-12 sm:px-10 sm:py-20">
      <div className="relative grid w-full gap-6 overflow-hidden rounded-3xl border border-[#F3D5DC] bg-white p-6 shadow-[0_12px_32px_rgba(232,111,138,0.08)] sm:p-10 md:grid-cols-[.65fr_1.35fr] md:items-center md:gap-12">
        <svg aria-hidden="true" viewBox="0 0 48 48" className="pointer-events-none absolute -right-4 -top-6 h-32 w-32 opacity-40 sm:right-4 sm:top-2">
          <g fill="#F7B9C8" stroke="#E86F8A" strokeWidth="1">
            <circle cx="24" cy="10" r="7" />
            <circle cx="37" cy="20" r="7" />
            <circle cx="32" cy="35" r="7" />
            <circle cx="16" cy="35" r="7" />
            <circle cx="11" cy="20" r="7" />
          </g>
          <circle cx="24" cy="24" r="5" fill="#E86F8A" />
        </svg>
        <p aria-hidden="true" className="relative font-display text-8xl font-medium leading-none tracking-[-.06em] text-[#F7B9C8] sm:text-9xl">
          404
        </p>
        <div>
          <p className="eyebrow mb-4">A quiet detour</p>
          <h1 className="font-display text-4xl font-medium leading-tight tracking-[-.02em] text-[#36242B] sm:text-5xl">
            This page is not on the menu.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#7A5C66] sm:text-base">
            We could not find the page or dish you were looking for. Take a moment, then choose where you would like to go next.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="outline">Back to Home</ButtonLink>
            <ButtonLink href="/menu">Explore the Menu</ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}

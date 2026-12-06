"use client";
import ErrorPanel from "@/components/ErrorPanel";

// Shown when something in this route throws. Next.js passes `reset` to retry.
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorPanel error={error} reset={reset} area="the reservation page" />;
}

"use client";
// "Ask about the menu" box (bonus AI feature). Talks to POST /api/assistant.
import Link from "next/link";
import { useState } from "react";
import { inputClass, smallButtonClass } from "@/components/formStyles";

interface Answer { answer: string; dishes: { slug: string; name: string; price: number }[]; mode: "ai" | "fallback"; model?: string }

export default function MenuAssistant() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<Answer | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function ask(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true); setError(""); setResult(null);
    try {
      const res = await fetch("/api/assistant", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ question }) });
      const data = await res.json();
      if (!res.ok) setError(data.fields?.question ?? data.error ?? "Something went wrong.");
      else setResult(data);
    } catch {
      setError("Could not reach the assistant. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-3xl border border-[#F3D5DC] bg-white p-5 sm:p-7">
      <form onSubmit={ask} className="flex flex-wrap gap-3">
        <label htmlFor="assistant-q" className="sr-only">Your question about the menu</label>
        <input id="assistant-q" value={question} onChange={(e) => setQuestion(e.target.value)} maxLength={300} placeholder="e.g. Which dishes are vegetarian and light?" className={`${inputClass(Boolean(error))} flex-1`} />
        <button type="submit" disabled={busy} className={smallButtonClass}>{busy ? "Thinking…" : "Ask"}</button>
      </form>
      {error && <p role="alert" className="mt-3 text-sm font-semibold text-[#A63D56]">{error}</p>}
      {result && (
        <div className="mt-4 space-y-3" aria-live="polite">
          <p className="text-sm leading-7 text-[#36242B]">{result.answer}</p>
          {result.mode === "ai" && result.model && <p className="text-xs text-[#7A5C66]">Answered by AI ({result.model})</p>}
          {result.dishes.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {result.dishes.map((d) => (
                <li key={d.slug}><Link href={`/menu/${d.slug}`} className={smallButtonClass}>{d.name}</Link></li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

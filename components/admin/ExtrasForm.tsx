"use client";

import { useEffect, useState } from "react";
import type { ProductExtras } from "@/lib/extras";
import { LIMITS } from "@/lib/admin/validate";
import { buttonClass, inputClass, quietButtonClass } from "@/components/admin/ui";

type QA = { q: string; a: string };
type Fields = { subtitle: string; alt: string; perfectFor: string; suits: string; personalise: string; qa: QA[] };

const fromExtras = (x: ProductExtras): Fields => ({
  subtitle: x.subtitle ?? "",
  alt: x.alt ?? "",
  perfectFor: x.perfectFor ?? "",
  suits: x.suits ?? "",
  personalise: x.personalise ?? "",
  qa: x.qa?.map((p) => ({ ...p })) ?? [],
});

/** How many characters of a page title Google usually shows. */
const GOOGLE_TITLE = 60;

export function Counter({ value, max }: { value: string; max: number }) {
  const over = value.length > max;
  return <span className={`text-xs ${over ? "font-semibold text-rose-deep" : "text-ink/50"}`}>{value.length}/{max}</span>;
}

export function Field({
  label,
  hint,
  value,
  max,
  onChange,
  multiline,
  placeholder,
}: {
  label: string;
  hint?: React.ReactNode;
  value: string;
  max: number;
  onChange: (v: string) => void;
  multiline?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium">{label}</span>
        <Counter value={value} max={max} />
      </span>
      {multiline ? (
        <textarea rows={3} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={inputClass} />
      ) : (
        <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={inputClass} />
      )}
      {hint && <span className="mt-1 block text-xs text-ink/60">{hint}</span>}
    </label>
  );
}

/** Warns before leaving the page with unsaved changes. */
export function useUnsavedWarning(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
}

export function SaveBar({ dirty, busy, message, error }: { dirty: boolean; busy: boolean; message: string; error: string }) {
  return (
    <div className="sticky bottom-0 -mx-4 mt-8 flex flex-wrap items-center gap-4 border-t border-ink/10 bg-white/95 px-4 py-3 backdrop-blur">
      <button type="submit" disabled={busy || !dirty} className={buttonClass}>
        {busy ? "Saving…" : "Save changes"}
      </button>
      <p role="status" aria-live="polite" className={`text-sm ${error ? "text-rose-deep" : "text-ink/70"}`}>
        {error || message || (dirty ? "You have unsaved changes." : "")}
      </p>
    </div>
  );
}

export const savedMessage = (live: boolean) =>
  live ? "Saved. It will show on the shop in about a minute." : "Saved (test mode: on this computer only).";

export default function ExtrasForm({ id, name, initial, live }: { id: number; name: string; initial: ProductExtras; live: boolean }) {
  const [saved, setSaved] = useState(() => fromExtras(initial));
  const [f, setF] = useState(saved);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const dirty = JSON.stringify(f) !== JSON.stringify(saved);
  useUnsavedWarning(dirty);

  const set = (key: keyof Omit<Fields, "qa">) => (v: string) => {
    setF((prev) => ({ ...prev, [key]: v }));
    setMessage("");
  };
  const setQa = (qa: QA[]) => {
    setF((prev) => ({ ...prev, qa }));
    setMessage("");
  };
  const move = (i: number, by: number) => {
    const qa = [...f.qa];
    [qa[i], qa[i + by]] = [qa[i + by], qa[i]];
    setQa(qa);
  };

  const title = f.subtitle.trim() ? `${name} — ${f.subtitle.trim()} · Shahpara` : `${name} · Shahpara`;

  return (
    <form
      className="mt-8 space-y-10"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        setMessage("");
        const res = await fetch("/api/admin/extras", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, extras: f }),
        }).catch(() => null);
        const body = await res?.json().catch(() => null);
        if (res?.ok && body?.extras) {
          const next = fromExtras(body.extras);
          setSaved(next);
          setF(next);
          setMessage(savedMessage(live));
        } else {
          setError(body?.error ?? "Couldn’t save. Check your connection and try again.");
        }
        setBusy(false);
      }}
    >
      <section className="space-y-5 rounded-lg border border-ink/10 bg-white p-5">
        <h2 className="font-display text-xl">Name and photo</h2>
        <Field
          label="Subtitle"
          value={f.subtitle}
          max={LIMITS.subtitle}
          onChange={set("subtitle")}
          placeholder="e.g. Eid gift box for her with candle & Eidi envelope"
          hint={
            <>
              Shown under the product name, and in Google’s title:{" "}
              <span className={title.length > GOOGLE_TITLE ? "text-amber-800" : ""}>“{title}”</span>
              {title.length > GOOGLE_TITLE && " — Google may cut this short; keep the most important words first."}
            </>
          }
        />
        <Field
          label="Photo description"
          value={f.alt}
          max={LIMITS.alt}
          onChange={set("alt")}
          multiline
          placeholder="Describe what the first photo shows"
          hint="Read by Google Images and by screen readers for blind visitors. Used only for photos that have no description in WordPress."
        />
      </section>

      <section className="space-y-5 rounded-lg border border-ink/10 bg-white p-5">
        <div>
          <h2 className="font-display text-xl">Good to know</h2>
          <p className="mt-1 text-sm text-ink/60">Shown on the product page above the details. Leave a line empty to hide it.</p>
        </div>
        <Field label="Perfect for" value={f.perfectFor} max={LIMITS.perfectFor} onChange={set("perfectFor")} multiline placeholder="e.g. Eid, birthdays, a thank-you" />
        <Field label="Suits" value={f.suits} max={LIMITS.suits} onChange={set("suits")} multiline placeholder="e.g. mothers, sisters, friends" />
        <Field label="You can personalise" value={f.personalise} max={LIMITS.personalise} onChange={set("personalise")} multiline placeholder="e.g. the name, a short message" />
      </section>

      <section className="space-y-5 rounded-lg border border-ink/10 bg-white p-5">
        <div>
          <h2 className="font-display text-xl">Questions and answers</h2>
          <p className="mt-1 text-sm text-ink/60">
            Shown under the product as “Questions about {name}”. Answer only what is true for this product — when unsure, point to WhatsApp.
          </p>
        </div>
        {f.qa.map((pair, i) => (
          <fieldset key={i} className="space-y-3 rounded-md border border-ink/10 p-4">
            <legend className="px-1 text-sm font-medium">Question {i + 1}</legend>
            <Field label="Question" value={pair.q} max={LIMITS.question} onChange={(q) => setQa(f.qa.map((p, j) => (j === i ? { ...p, q } : p)))} />
            <Field label="Answer" value={pair.a} max={LIMITS.answer} multiline onChange={(a) => setQa(f.qa.map((p, j) => (j === i ? { ...p, a } : p)))} />
            <div className="flex gap-2">
              <button type="button" className={quietButtonClass} disabled={i === 0} onClick={() => move(i, -1)} aria-label={`Move question ${i + 1} up`}>
                ↑ Up
              </button>
              <button type="button" className={quietButtonClass} disabled={i === f.qa.length - 1} onClick={() => move(i, 1)} aria-label={`Move question ${i + 1} down`}>
                ↓ Down
              </button>
              <button type="button" className={`${quietButtonClass} ml-auto text-rose-deep`} onClick={() => setQa(f.qa.filter((_, j) => j !== i))}>
                Remove
              </button>
            </div>
          </fieldset>
        ))}
        <button type="button" className={quietButtonClass} disabled={f.qa.length >= LIMITS.qaCount} onClick={() => setQa([...f.qa, { q: "", a: "" }])}>
          + Add a question
        </button>
      </section>

      <SaveBar dirty={dirty} busy={busy} message={message} error={error} />
    </form>
  );
}

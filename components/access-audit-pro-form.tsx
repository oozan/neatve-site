"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { proSiteCounts } from "@/lib/access-audit";
import styles from "./access-audit-pro-form.module.css";

const fallbackError = "That didn't work. Please try again in a moment.";

export function AccessAuditProForm() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const doneRef = useRef<HTMLHeadingElement>(null);

  // The form is replaced, so move focus to what replaced it.
  useEffect(() => {
    if (state === "done") {
      doneRef.current?.focus();
    }
  }, [state]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (state === "sending") {
      return;
    }

    const data = Object.fromEntries(new FormData(event.currentTarget));
    setState("sending");
    setError("");

    try {
      const response = await fetch("/api/access-audit-pro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        setError(payload.error || fallbackError);
        setState("idle");
        return;
      }

      setState("done");
    } catch {
      setError(fallbackError);
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className={styles.card}>
        <h3 ref={doneRef} tabIndex={-1}>
          You’re on the list
        </h3>
        <p>
          Thank you. You’ll get an email when there is news about Pro. The free
          plugin is ready to use now.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.card} onSubmit={handleSubmit}>
      <h3>Tell me when it’s ready</h3>

      <label className={styles.field}>
        <span>Email</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          maxLength={160}
          required
        />
      </label>

      <label className={styles.field}>
        <span>How many WordPress sites do you look after?</span>
        <select name="sites" defaultValue="" required>
          <option value="" disabled>
            Choose one
          </option>
          {proSiteCounts.map((count) => (
            <option key={count}>{count}</option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span>What would make it worth paying for? (optional)</span>
        <textarea name="wish" rows={3} maxLength={1000} />
      </label>

      <div className={styles.trap} aria-hidden="true">
        <input type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <p className={styles.error} role="alert">
        {error}
      </p>

      <button
        type="submit"
        className="button button-primary"
        aria-disabled={state === "sending"}
      >
        {state === "sending" ? "Sending…" : "Join the list"}
      </button>

      <p className={styles.note}>
        No payment and no commitment. We’ll only email you about Access Audit
        Pro, and you can leave the list by replying. See our{" "}
        <Link href="/privacy">privacy notice</Link>.
      </p>
    </form>
  );
}

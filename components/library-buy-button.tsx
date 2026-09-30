"use client";

import { useState } from "react";

export function LibraryBuyButton({
  bookId,
  label,
}: {
  bookId: string;
  label: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/library/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookId }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error ?? "Unable to start checkout right now.");
        setLoading(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Unable to start checkout right now. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        className="button button-primary"
        onClick={handleClick}
        disabled={loading}
      >
        {loading ? "Redirecting..." : label}
      </button>
      {error ? (
        <p style={{ marginTop: "10px", fontSize: "0.85rem", color: "#b3261e" }}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

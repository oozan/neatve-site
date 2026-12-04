"use client";

import { FormEvent, useMemo, useState } from "react";

type ContactState = "idle" | "submitting" | "success" | "error";

const initialForm = {
  name: "",
  email: "",
  message: "",
  company: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [state, setState] = useState<ContactState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const submitLabel = useMemo(() => {
    switch (state) {
      case "submitting":
        return "Sending...";
      case "success":
        return "Message sent";
      default:
        return "Send message";
    }
  }, [state]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setState("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(payload.error || "Could not send your message.");
      }

      setState("success");
      setForm(initialForm);
    } catch (error) {
      setState("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not send your message right now.",
      );
    }
  }

  if (state === "success") {
    return (
      <div className="contact-success-card" role="status" aria-live="polite">
        <h2>Your message was sent</h2>
        <p>
          Thank you. We will reply to the email address you gave.
        </p>
        <button
          type="button"
          className="button button-secondary"
          onClick={() => setState("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      className="contact-form-card"
      onSubmit={handleSubmit}
      autoComplete="off"
    >
      <div className="contact-form-grid">
        <label className="contact-field">
          <span>Name</span>
          <input
            type="text"
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
            autoComplete="off"
            minLength={2}
            maxLength={120}
            required
          />
        </label>

        <label className="contact-field">
          <span>Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((current) => ({ ...current, email: event.target.value }))
            }
            autoComplete="off"
            maxLength={160}
            required
          />
        </label>
      </div>

      <label className="contact-field contact-field-hidden" aria-hidden="true">
        <span>Company</span>
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.company}
          onChange={(event) =>
            setForm((current) => ({ ...current, company: event.target.value }))
          }
        />
      </label>

        <label className="contact-field">
          <span>Message</span>
          <textarea
          value={form.message}
          onChange={(event) =>
            setForm((current) => ({ ...current, message: event.target.value }))
          }
          placeholder="How can we help?"
          minLength={12}
          maxLength={4000}
          rows={8}
          required
        />
      </label>

      <div className="contact-form-footer">
        <p className="contact-form-note">
          Only Neatve gets your message. We use it to reply to you.
        </p>

        <button
          type="submit"
          className="button button-primary"
          disabled={state === "submitting"}
        >
          {submitLabel}
        </button>
      </div>

      {state === "error" ? (
        <p className="contact-error-text" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </form>
  );
}

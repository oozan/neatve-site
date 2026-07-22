"use client";

import { useEffect, useState } from "react";

const storageKey = "neatve-cookie-banner-closed";

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(window.localStorage.getItem(storageKey) !== "true");
  }, []);

  function closeBanner() {
    window.localStorage.setItem(storageKey, "true");
    setIsVisible(false);
  }

  if (!isVisible) return null;

  return (
    <section className="cookie-banner" aria-label="Cookie notice">
      <button
        className="cookie-banner-close"
        type="button"
        aria-label="Close cookie notice"
        onClick={closeBanner}
      >
        <span aria-hidden>×</span>
      </button>
      <div className="cookie-banner-copy">
        <h2>Legally-required cookie banner</h2>
        <p className="cookie-banner-lead">
          Neatve doesn&apos;t use third-party cookies, only a single in-house cookie.
        </p>
        <p>
          No data is sent to a third party. Ursula von der Leyen would be so proud.
        </p>
      </div>
      <div className="cookie-banner-figure" aria-hidden>
        <span className="cookie-figure-head" />
        <span className="cookie-figure-body" />
        <span className="cookie-figure-arm cookie-figure-arm-left" />
        <span className="cookie-figure-arm cookie-figure-arm-right" />
        <span className="cookie-figure-thumb cookie-figure-thumb-left" />
        <span className="cookie-figure-thumb cookie-figure-thumb-right" />
      </div>
    </section>
  );
}

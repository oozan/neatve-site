"use client";

import { useEffect } from "react";

export function MotionObserver() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const motionScenes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-motion-scene]"),
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.12,
      },
    );

    elements.forEach((element) => observer.observe(element));

    const motionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("motion-active", entry.isIntersecting);
        });
      },
      {
        rootMargin: "20% 0px",
        threshold: 0.05,
      },
    );

    motionScenes.forEach((element) => motionObserver.observe(element));

    return () => {
      observer.disconnect();
      motionObserver.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return null;
}

"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

type Experience = "normal" | "agentic";

const storageKey = "neatve-experience";

function applyExperience(experience: Experience) {
  document.documentElement.dataset.experience = experience;
}

// The agentic view only exists on the home page. Every other page stays normal,
// even for someone who left the agentic view on.
export function ExperienceSync() {
  const pathname = usePathname();

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(storageKey);
    } catch {
      // Storage can be blocked. The normal site still works.
    }
    applyExperience(pathname === "/" && saved === "agentic" ? "agentic" : "normal");
  }, [pathname]);

  return null;
}

// The agentic view has its own "Normal view" button to come back.
export function AgenticViewButton() {
  const pathname = usePathname();
  const router = useRouter();

  function openAgenticView() {
    try {
      window.localStorage.setItem(storageKey, "agentic");
    } catch {
      // Without storage the view can only open from the home page.
    }

    if (pathname === "/") {
      applyExperience("agentic");
      window.scrollTo(0, 0);
    } else {
      router.push("/");
    }
  }

  return (
    <button type="button" className="agentic-view-button" onClick={openAgenticView}>
      Agentic view
    </button>
  );
}

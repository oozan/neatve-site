"use client";

import { useEffect, useState } from "react";

type Experience = "normal" | "agentic";

const storageKey = "neatve-experience";

function applyExperience(experience: Experience) {
  document.documentElement.dataset.experience = experience;
  window.localStorage.setItem(storageKey, experience);
}

export function ExperienceToggle() {
  const [experience, setExperience] = useState<Experience>("normal");

  useEffect(() => {
    const savedExperience = window.localStorage.getItem(storageKey) as Experience | null;
    const activeExperience = savedExperience === "agentic" ? "agentic" : "normal";
    document.documentElement.dataset.experience = activeExperience;
    setExperience(activeExperience);

    function handleExternalChange(event: Event) {
      const nextExperience = (event as CustomEvent<Experience>).detail;
      if (nextExperience === "agentic" || nextExperience === "normal") {
        setExperience(nextExperience);
      }
    }

    window.addEventListener("neatve-experience-change", handleExternalChange);
    return () => window.removeEventListener("neatve-experience-change", handleExternalChange);
  }, []);

  function chooseExperience(nextExperience: Experience) {
    setExperience(nextExperience);
    applyExperience(nextExperience);
    window.dispatchEvent(new CustomEvent("neatve-experience-change", { detail: nextExperience }));
  }

  return (
    <div className="experience-toggle" aria-label="Website experience mode">
      <button
        type="button"
        aria-pressed={experience === "normal"}
        onClick={() => chooseExperience("normal")}
      >
        Normal
      </button>
      <button
        type="button"
        aria-pressed={experience === "agentic"}
        onClick={() => chooseExperience("agentic")}
      >
        Agentic
      </button>
    </div>
  );
}

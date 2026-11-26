"use client";

import { MotionConfig } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { QUESTIONNAIRE_HREF } from "@/content/levels";
import { isPathKey, type PathKey } from "@/content/paths";

interface PathSelection {
  selected: PathKey;
  select: (key: PathKey) => void;
  /** the child's age, once the parent picked one; shared by the hero, the explorer and the questionnaire link */
  age: number | null;
  setAge: (age: number) => void;
}

const PathSelectionContext = createContext<PathSelection | null>(null);

/** Shares the selected path and the picked age across the page; mirrors the path in the URL hash. */
export function PathSelectionProvider({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<PathKey>("p");
  const [age, setAge] = useState<number | null>(null);

  useEffect(() => {
    const fromHash = () => {
      const key = window.location.hash.replace("#", "").toLowerCase();
      if (isPathKey(key)) setSelected(key);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const select = useCallback((key: PathKey) => {
    setSelected(key);
    window.history.replaceState(null, "", `#${key}`);
  }, []);

  const value = useMemo(() => ({ selected, select, age, setAge }), [selected, select, age]);

  return (
    <PathSelectionContext value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </PathSelectionContext>
  );
}

export function usePathSelection(): PathSelection {
  const context = useContext(PathSelectionContext);
  if (!context) throw new Error("usePathSelection must be used inside PathSelectionProvider");
  return context;
}

/** The questionnaire link, carrying the picked age so the form can prefill it. */
export function useQuestionnaireHref(): string {
  const age = useContext(PathSelectionContext)?.age ?? null;
  return age === null ? QUESTIONNAIRE_HREF : `${QUESTIONNAIRE_HREF}?varsta=${age}`;
}

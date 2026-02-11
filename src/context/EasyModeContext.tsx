"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type EasyModeContextType = {
  isEasyMode: boolean;
  toggleEasyMode: () => void;
};

const EasyModeContext = createContext<EasyModeContextType | undefined>(undefined);

export function EasyModeProvider({ children }: { children: React.ReactNode }) {
  const [isEasyMode, setIsEasyMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("ecovalor_easy_mode");
    if (saved === "true") setIsEasyMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("ecovalor_easy_mode", String(isEasyMode));
    if (isEasyMode) {
      document.body.classList.add("easy-mode-active");
    } else {
      document.body.classList.remove("easy-mode-active");
    }
  }, [isEasyMode]);

  const toggleEasyMode = () => setIsEasyMode((prev) => !prev);

  return (
    <EasyModeContext.Provider value={{ isEasyMode, toggleEasyMode }}>
      {children}
    </EasyModeContext.Provider>
  );
}

export function useEasyMode() {
  const context = useContext(EasyModeContext);
  if (context === undefined) {
    throw new Error("useEasyMode must be used within an EasyModeProvider");
  }
  return context;
}

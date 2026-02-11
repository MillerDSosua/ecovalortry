"use client";

import { useEasyMode } from "@/context/EasyModeContext";
import { Button } from "@/components/ui/button";
import { Accessibility } from "lucide-react";

export function EasyModeToggle() {
  const { isEasyMode, toggleEasyMode } = useEasyMode();

  return (
    <Button
      variant={isEasyMode ? "secondary" : "outline"}
      size="sm"
      onClick={toggleEasyMode}
      className={`fixed top-4 right-4 z-[100] gap-2 eco-shadow border-primary/20 ${
        isEasyMode ? "bg-secondary scale-110" : ""
      }`}
    >
      <Accessibility className="h-4 w-4" />
      <span className="font-semibold">{isEasyMode ? "Modo Padrão" : "Modo Fácil"}</span>
    </Button>
  );
}

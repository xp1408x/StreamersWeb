"use client"

import type React from "react"

import { useTheme, type Theme } from "@/lib/theme-context"
import { Button } from "@/components/ui/button"
import { Gamepad2, Sword, Zap } from "lucide-react"

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  const themes: { value: Theme; label: string; icon: React.ReactNode }[] = [
    { value: "retro", label: "Retro", icon: <Gamepad2 className="h-4 w-4" /> },
    { value: "medieval", label: "Medieval", icon: <Sword className="h-4 w-4" /> },
    { value: "futuristic", label: "Futurista", icon: <Zap className="h-4 w-4" /> },
  ]

  return (
    <div className="flex items-center gap-2 p-1 rounded-lg bg-secondary/30 backdrop-blur-sm border border-border">
      {themes.map((t) => (
        <Button
          key={t.value}
          variant={theme === t.value ? "default" : "ghost"}
          size="sm"
          onClick={() => setTheme(t.value)}
          className="gap-2 transition-all"
        >
          {t.icon}
          <span className="hidden sm:inline">{t.label}</span>
        </Button>
      ))}
    </div>
  )
}

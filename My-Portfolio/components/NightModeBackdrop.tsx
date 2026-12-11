"use client";

import React from "react";
import { useTheme } from "@/contexts/ThemeContext";

interface NightModeBackdropProps {
  variant?: "blue" | "purple" | "cyan";
}

const NightModeBackdrop: React.FC<NightModeBackdropProps> = ({
  variant = "blue",
}) => {
  const { theme } = useTheme();

  if (theme !== "dark") return null;

  const primaryGlow =
    variant === "purple"
      ? "bg-[radial-gradient(circle,rgba(139,92,246,0.14)_0%,transparent_68%)]"
      : variant === "cyan"
        ? "bg-[radial-gradient(circle,rgba(6,182,212,0.12)_0%,transparent_68%)]"
        : "bg-[radial-gradient(circle,rgba(59,130,246,0.14)_0%,transparent_68%)]";

  const secondaryGlow =
    variant === "purple"
      ? "bg-[radial-gradient(circle,rgba(59,130,246,0.11)_0%,transparent_70%)]"
      : variant === "cyan"
        ? "bg-[radial-gradient(circle,rgba(139,92,246,0.12)_0%,transparent_70%)]"
        : "bg-[radial-gradient(circle,rgba(99,102,241,0.12)_0%,transparent_70%)]";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Subtle architectural dot-grid pattern */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.16) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 50%, #000 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 50%, #000 50%, transparent 100%)",
        }}
      />

      {/* Ambient corner glows */}
      <div
        className={`absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl ${primaryGlow}`}
      />
      <div
        className={`absolute -bottom-28 -right-24 w-[460px] h-[460px] rounded-full blur-3xl ${secondaryGlow}`}
      />

      {/* Subtle diagonal surface sheen */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-500/[0.03] to-transparent" />
    </div>
  );
};

export default NightModeBackdrop;

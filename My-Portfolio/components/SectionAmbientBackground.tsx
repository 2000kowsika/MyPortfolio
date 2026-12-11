"use client";

import React from "react";
import { useTheme } from "@/contexts/ThemeContext";

const SectionAmbientBackground = () => {
  const { theme } = useTheme();

  if (theme !== "dark") return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b1224_0%,#0f172a_45%,#0a1428_100%)]" />

      <div className="absolute inset-0 opacity-55 [background-image:radial-gradient(rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="absolute -top-32 -left-28 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.2)_0%,rgba(59,130,246,0.1)_36%,transparent_72%)] blur-3xl" />
      <div className="absolute top-[22%] -right-36 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.2)_0%,rgba(79,70,229,0.11)_40%,transparent_74%)] blur-3xl" />
      <div className="absolute -bottom-36 left-[18%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.14)_0%,transparent_72%)] blur-3xl" />

      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(59,130,246,0.05)_40%,transparent_72%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-12%,rgba(147,197,253,0.12)_0%,transparent_58%)]" />
    </div>
  );
};

export default SectionAmbientBackground;

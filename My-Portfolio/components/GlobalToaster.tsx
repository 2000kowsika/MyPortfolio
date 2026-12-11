"use client";

import { Toaster } from "react-hot-toast";
import { useTheme } from "@/contexts/ThemeContext";

export default function GlobalToaster() {
  const { theme, isHydrated } = useTheme();

  return (
    <Toaster
      position="top-center"
      gutter={10}
      containerStyle={{ top: 16, zIndex: 2147483647 }}
      toastOptions={{
        duration: 3500,
        style: {
          background: isHydrated && theme === "dark" ? "#111827" : "#ffffff",
          color: isHydrated && theme === "dark" ? "#f3f4f6" : "#111827",
          border:
            isHydrated && theme === "dark"
              ? "1px solid #374151"
              : "1px solid #e5e7eb",
          boxShadow:
            isHydrated && theme === "dark"
              ? "0 12px 30px rgba(0, 0, 0, 0.45)"
              : "0 12px 30px rgba(15, 23, 42, 0.16)",
          borderRadius: "12px",
          padding: "12px 14px",
          maxWidth: "min(92vw, 460px)",
        },
        success: {
          iconTheme: { primary: "#22c55e", secondary: "#ffffff" },
        },
        error: {
          iconTheme: { primary: "#ef4444", secondary: "#ffffff" },
        },
      }}
    />
  );
}

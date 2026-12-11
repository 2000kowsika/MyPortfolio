"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import profileImg from "@/assets/profile-photo.jpg";
import { HERO } from "@/constants";
import { useTheme } from "@/contexts/ThemeContext";

const SESSION_KEY = "portfolio_intro_shown";

const LoadingScreen = () => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Show loading screen only on initial portfolio open, not repeated internal navigation
    const alreadyShown = sessionStorage.getItem(SESSION_KEY);
    if (alreadyShown) return;

    setIsVisible(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let current = 0;
    const interval = window.setInterval(() => {
      current = Math.min(100, current + (current < 70 ? 6 : 4));
      setProgress(current);

      if (current >= 100) {
        window.clearInterval(interval);
        sessionStorage.setItem(SESSION_KEY, "1");
        window.setTimeout(() => {
          setIsVisible(false);
          document.body.style.overflow = prevOverflow;
        }, 280);
      }
    }, 35);

    return () => {
      window.clearInterval(interval);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center px-6 select-none ${
            theme === "dark"
              ? "bg-[radial-gradient(circle_at_50%_45%,#1e293b_0%,#0f172a_60%,#090f24_100%)]"
              : "bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#f5f3ff_55%,#ede9fe_100%)]"
          }`}
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col items-center text-center max-w-xs sm:max-w-sm w-full"
          >
            {/* Circular Profile Photo */}
            <div
              className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[3px] mb-6 shadow-xl ${
                theme === "dark"
                  ? "bg-gradient-to-tr from-blue-500 via-purple-500 to-cyan-400"
                  : "bg-white ring-1 ring-gray-200/80 shadow-[0_12px_32px_rgba(99,102,241,0.16)]"
              }`}
            >
              <div
                className={`relative w-full h-full rounded-full overflow-hidden ${
                  theme === "dark"
                    ? "bg-[radial-gradient(circle_at_50%_42%,rgba(56,189,248,0.24)_0%,rgba(15,23,42,0.95)_80%)]"
                    : "bg-[radial-gradient(circle_at_50%_42%,#ffffff_0%,#e0f2fe_55%,#ede9fe_100%)]"
                }`}
              >
                <Image
                  src={profileImg}
                  alt={`${HERO.name} profile`}
                  fill
                  priority
                  quality={100}
                  sizes="128px"
                  className="object-cover object-top translate-y-1"
                />
              </div>
            </div>

            {/* Role Subtitle */}
            <p className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent mb-2">
              FULL-STACK DEVELOPER
            </p>

            {/* Name */}
            <h1
              className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-wider uppercase mb-6 ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              {HERO.name}
            </h1>

            {/* Progress Bar */}
            <div className="w-60 sm:w-72">
              <div
                className={`w-full h-2 rounded-full overflow-hidden ${
                  theme === "dark" ? "bg-gray-800" : "bg-gray-200/80"
                }`}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 transition-[width] duration-75 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs sm:text-sm mt-2.5">
                <span
                  className={
                    theme === "dark" ? "text-gray-400" : "text-gray-500"
                  }
                >
                  Loading experience...
                </span>
                <span
                  className={`font-semibold tabular-nums ${
                    theme === "dark" ? "text-gray-200" : "text-gray-800"
                  }`}
                >
                  {progress}%
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;

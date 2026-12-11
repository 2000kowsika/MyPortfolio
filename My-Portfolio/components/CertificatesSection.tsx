"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiAward, FiCalendar, FiExternalLink, FiX } from "react-icons/fi";
import { FaAward } from "react-icons/fa6";
import { CERTIFICATES } from "@/constants";
import { useTheme } from "@/contexts/ThemeContext";

const CertificatesSection = () => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Lock background scroll and handle Escape key while the modal is open
  useEffect(() => {
    if (!isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setIsOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            zIndex: 9999,
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificates-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            style={{ maxHeight: "88vh" }}
            className="w-full max-w-5xl max-h-[88vh] rounded-2xl bg-white text-gray-900 border border-gray-200 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Fixed Modal Header */}
            <div className="shrink-0 flex items-center justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 border-b border-gray-200 bg-white">
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-md shrink-0">
                  <FiAward className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3
                    id="certificates-modal-title"
                    className="text-lg sm:text-2xl font-bold text-gray-900 truncate"
                  >
                    Certifications &amp; Achievements
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 truncate">
                    Verified technical licenses, course completions, and certificates
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close certificates modal"
                className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Vertically Scrollable Certificate Grid */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-white" style={{ overflowY: "auto" }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {CERTIFICATES.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:border-blue-300 hover:shadow-md"
                  >
                    <div>
                      {/* Top Row: Thumbnail + Title / Issuer / Year */}
                      <div className="flex items-start gap-4 mb-4">
                        <div
                          style={{ width: "112px", height: "80px" }}
                          className="relative shrink-0 rounded-lg overflow-hidden border border-gray-200 bg-gray-50"
                        >
                          <Image
                            src={cert.thumbnail}
                            alt={cert.title}
                            fill
                            sizes="112px"
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="font-bold text-base sm:text-lg leading-snug text-gray-900 mb-1.5">
                            {cert.title}
                          </h4>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
                            <span className="inline-flex items-center gap-1 font-medium text-blue-600">
                              <FiAward className="w-3.5 h-3.5 shrink-0" />
                              <span>{cert.issuer}</span>
                            </span>
                            <span className="inline-flex items-center gap-1 text-gray-500">
                              <FiCalendar className="w-3.5 h-3.5 shrink-0" />
                              <span>{cert.year}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Short Description */}
                      <p className="text-xs sm:text-sm leading-relaxed text-gray-600 mb-4">
                        {cert.description}
                      </p>

                      {/* Skill/Category Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {cert.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Individual View Button */}
                    <div className="mt-auto">
                      <a
                        href={cert.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-sm hover:shadow transition-all duration-200"
                      >
                        <FiExternalLink className="w-4 h-4" />
                        <span>View</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="mt-16 sm:mt-20 pt-2" style={{ marginTop: "4rem" }}>
      {/* Clickable Certificates Summary Card */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        whileHover={{ y: -2, scale: 1.005 }}
        whileTap={{ scale: 0.995 }}
        className={`w-full text-left rounded-2xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer group ${
          theme === "dark"
            ? "bg-gray-800/85 border-gray-700/80 hover:border-blue-500/60 shadow-xl hover:shadow-blue-500/10"
            : "bg-white border-gray-200 hover:border-blue-300 shadow-[0_6px_24px_rgba(15,23,42,0.06)] hover:shadow-[0_10px_30px_rgba(37,99,235,0.12)]"
        }`}
      >
        {/* Icon + Title Side by Side in the Same Horizontal Row */}
        <div className="flex flex-row items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform duration-300">
            <FaAward className="w-6 h-6 text-white" />
          </div>
          <h3
            className={`text-xl sm:text-2xl font-bold leading-none ${
              theme === "dark" ? "text-blue-400" : "text-blue-600"
            }`}
          >
            Certificates
          </h3>
        </div>

        {/* Description Below Title */}
        <p
          className={`mt-3 sm:pl-16 text-sm sm:text-base transition-colors duration-300 ${
            theme === "dark" ? "text-gray-300" : "text-gray-600"
          }`}
        >
          View my professional certifications, technical credentials, and achievements.
        </p>
      </motion.button>

      {isMounted && createPortal(modalContent, document.body)}
    </div>
  );
};

export default CertificatesSection;

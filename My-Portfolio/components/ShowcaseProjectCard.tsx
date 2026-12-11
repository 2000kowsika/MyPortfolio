"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image, { StaticImageData } from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiGithub,
  FiExternalLink,
  FiLayers,
  FiCode,
  FiX,
  FiCheckCircle,
  FiCalendar,
} from "react-icons/fi";
import { MdArrowOutward } from "react-icons/md";
import { useTheme } from "@/contexts/ThemeContext";

export interface ShowcaseProjectItem {
  id: number;
  name: string;
  description: string;
  image: string | StaticImageData;
  githubLink: string;
  backendGithubLink?: string;
  viewDemo: string;
  tech: string[];
}

export interface ShowcaseActionButton {
  cardLabel: string;
  modalLabel: string;
  href: string;
  icon: "github" | "external";
  variant: "outline" | "gradient" | "white";
}

export interface ShowcaseProjectConfig {
  cardDescription: string;
  cardTags: string[];
  typeLabel?: string;
  techStackCountLabel: string;
  statusLabel: string;
  durationLabel?: string;
  keyFeatures: string[];
  modalTechnologies: string[];
  actions: ShowcaseActionButton[];
}

interface ShowcaseProjectCardProps {
  project: ShowcaseProjectItem;
  index: number;
  config: ShowcaseProjectConfig;
}

const ShowcaseProjectCard: React.FC<ShowcaseProjectCardProps> = ({
  project,
  index,
  config,
}) => {
  const { theme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const modalTitleId = `${project.name.toLowerCase().replace(/\s+/g, "-")}-modal-title`;
  const isPyramidEduCard = project.name === "PyramidEdu";

  const renderActionIcon = (icon: "github" | "external") =>
    icon === "github" ? (
      <FiGithub className="w-4 h-4 shrink-0" />
    ) : (
      <FiExternalLink className="w-4 h-4 shrink-0" />
    );

  const getCardActionClassName = (action: ShowcaseActionButton) =>
    action.variant === "white"
      ? "w-full min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border-2 border-gray-900 text-gray-900 bg-white hover:bg-gray-100 text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap"
      : action.variant === "outline"
        ? `w-full min-h-[44px] flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
            theme === "dark"
              ? "border-gray-400 text-white hover:bg-gray-700/60"
              : "border-gray-900 text-gray-900 bg-white hover:bg-gray-50"
          }`
        : "w-full min-h-[44px] flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white hover:opacity-95 shadow-md text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap";

  const getModalActionClassName = (action: ShowcaseActionButton) =>
    action.variant === "outline" || action.variant === "white"
      ? "flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl border-2 border-gray-900 text-gray-900 bg-white hover:bg-gray-50 text-sm font-semibold transition-all duration-200"
      : "flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white hover:opacity-95 shadow-md text-sm font-semibold transition-all duration-200";

  const pyramidEduPrimaryActions = isPyramidEduCard
    ? config.actions.filter((action) => action.cardLabel !== "Demo")
    : [];
  const pyramidEduDemoAction = isPyramidEduCard
    ? config.actions.find((action) => action.cardLabel === "Demo")
    : undefined;

  const modalContent = (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setIsModalOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            zIndex: 9999,
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={modalTitleId}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            style={{ maxHeight: "90vh" }}
            className="w-full max-w-3xl rounded-2xl bg-white text-gray-900 border border-gray-200 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Fixed Modal Header */}
            <div className="shrink-0 flex items-center justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 border-b border-gray-200 bg-white">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <FiCode className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs font-bold tracking-wider uppercase text-blue-600">
                    PROJECT SHOWCASE
                  </p>
                  <h3
                    id={modalTitleId}
                    className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight truncate"
                  >
                    {project.name}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label={`Close ${project.name} details modal`}
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Independently Scrollable Modal Content */}
            <div
              className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-6 bg-white"
              style={{ overflowY: "auto" }}
            >
              {/* Project Preview Image */}
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-md bg-gray-50">
                <Image
                  src={project.image}
                  alt={`${project.name} Homepage Preview`}
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="w-full h-auto object-contain block"
                />
              </div>

              {/* Project Information Panel */}
              <div className="rounded-xl bg-gray-50 border border-gray-200 p-4 sm:p-5">
                <div
                  className={`grid grid-cols-1 gap-4 ${
                    config.durationLabel
                      ? "sm:grid-cols-2 lg:grid-cols-4"
                      : "sm:grid-cols-3"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <FiCheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                        TYPE
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        {config.typeLabel || "Full-Stack Application"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FiLayers className="w-5 h-5 text-violet-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                        TECH STACK
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        {config.techStackCountLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FiExternalLink className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                        STATUS
                      </p>
                      <p className="text-sm font-semibold text-emerald-600">
                        {config.statusLabel}
                      </p>
                    </div>
                  </div>

                  {config.durationLabel && (
                    <div className="flex items-start gap-3">
                      <FiCalendar className="w-5 h-5 text-indigo-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                          DURATION
                        </p>
                        <p className="text-sm font-semibold text-gray-900">
                          {config.durationLabel}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Full Project Overview & Key Features */}
              <div>
                <h4 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                  FULL PROJECT OVERVIEW &amp; KEY FEATURES
                </h4>
                <ul className="space-y-3">
                  {config.keyFeatures.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-gray-700"
                    >
                      <span className="w-2 h-2 rounded-full bg-indigo-500 mt-2 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies & Frameworks */}
              <div>
                <h4 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                  TECHNOLOGIES &amp; FRAMEWORKS
                </h4>
                <div className="flex flex-wrap gap-2">
                  {config.modalTechnologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-gray-100 text-gray-800 border border-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action Buttons */}
              {isPyramidEduCard ? (
                <div className="pt-2 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {pyramidEduPrimaryActions.map((action) => (
                      <a
                        key={action.modalLabel}
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={getModalActionClassName(action)}
                      >
                        {renderActionIcon(action.icon)}
                        <span>{action.modalLabel}</span>
                        <MdArrowOutward className="w-4 h-4 shrink-0" />
                      </a>
                    ))}
                  </div>

                  {pyramidEduDemoAction && (
                    <div className="flex justify-center">
                      <a
                        href={pyramidEduDemoAction.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${getModalActionClassName(
                          pyramidEduDemoAction
                        )} w-full max-w-[280px]`}
                      >
                        {renderActionIcon(pyramidEduDemoAction.icon)}
                        <span>{pyramidEduDemoAction.modalLabel}</span>
                        <MdArrowOutward className="w-4 h-4 shrink-0" />
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className={`grid grid-cols-1 gap-3 pt-2 ${
                    config.actions.length > 1 ? "sm:grid-cols-2" : ""
                  }`}
                >
                  {config.actions.map((action) => (
                    <a
                      key={action.modalLabel}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={getModalActionClassName(action)}
                    >
                      {renderActionIcon(action.icon)}
                      <span>{action.modalLabel}</span>
                      <MdArrowOutward className="w-4 h-4 shrink-0" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.15 }}
        whileHover={{ y: -5 }}
        viewport={{ once: true, amount: 0.3 }}
        className={`group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border flex flex-col relative ${
          theme === "dark"
            ? "bg-gray-800/90 border-gray-700/60 hover:border-blue-400/60"
            : "bg-white border-gray-200/80 hover:border-blue-300"
        }`}
      >
        {/* Top Section – Preview Image + Left-Aligned View Details Button */}
        <div className="p-4 sm:p-5 pb-0">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gray-900">
            <Image
              src={project.image}
              alt={project.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-left-top transition-transform duration-500 group-hover:scale-105"
            />

            {/* Subtle dark overlay on hover (and light tint on mobile) */}
            <div className="absolute inset-0 bg-black/25 md:bg-black/45 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>

          <div className="mt-3 flex justify-start">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <FiLayers className="w-4 h-4 shrink-0" />
              <span>View Details</span>
            </button>
          </div>
        </div>

        {/* Bottom Section – Project Information */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col">
          <h3
            className={`text-xl font-bold mb-2.5 ${
              theme === "dark" ? "text-white" : "text-gray-900"
            }`}
          >
            {project.name}
          </h3>

          <p
            className={`text-sm leading-relaxed ${
              theme === "dark" ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {config.cardDescription}
          </p>

          <div
            className={`border-t my-4 ${
              theme === "dark" ? "border-gray-700/70" : "border-gray-200"
            }`}
          />

          {/* Technology Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {config.cardTags.map((tag) => (
              <span
                key={tag}
                className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                  theme === "dark"
                    ? "bg-gray-900/70 text-gray-200 border-gray-700"
                    : "bg-gray-100 text-gray-800 border-gray-200/80"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          {isPyramidEduCard ? (
            <div className="mt-auto space-y-2.5 sm:space-y-3">
              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 sm:gap-3">
                {pyramidEduPrimaryActions.map((action) => (
                  <a
                    key={action.cardLabel}
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={getCardActionClassName(action)}
                  >
                    {renderActionIcon(action.icon)}
                    <span>{action.cardLabel}</span>
                    <MdArrowOutward className="w-4 h-4 shrink-0" />
                  </a>
                ))}
              </div>

              {pyramidEduDemoAction && (
                <div className="flex justify-center">
                  <a
                    href={pyramidEduDemoAction.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${getCardActionClassName(
                      pyramidEduDemoAction
                    )} max-w-[240px]`}
                  >
                    {renderActionIcon(pyramidEduDemoAction.icon)}
                    <span>{pyramidEduDemoAction.cardLabel}</span>
                    <MdArrowOutward className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              )}
            </div>
          ) : (
            <div
              className={`grid gap-2.5 sm:gap-3 mt-auto ${
                config.actions.length === 1
                  ? "grid-cols-1"
                  : "grid-cols-1 min-[360px]:grid-cols-2"
              }`}
            >
              {config.actions.map((action) => (
                <a
                  key={action.cardLabel}
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={getCardActionClassName(action)}
                >
                  {renderActionIcon(action.icon)}
                  <span>{action.cardLabel}</span>
                  <MdArrowOutward className="w-4 h-4 shrink-0" />
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>

      {isMounted && createPortal(modalContent, document.body)}
    </>
  );
};

export default ShowcaseProjectCard;

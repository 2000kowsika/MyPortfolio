"use client";
import { PROJECTS } from "@/constants";
import React from "react";
import { MdArrowOutward } from "react-icons/md";
import { motion } from "framer-motion";
import Image, { StaticImageData } from "next/image";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { useTheme } from "@/contexts/ThemeContext";
import GearSphereProjectCard from "./GearSphereProjectCard";
import NightModeBackdrop from "./NightModeBackdrop";
import ShowcaseProjectCard, {
  ShowcaseProjectConfig,
  ShowcaseProjectItem,
} from "./ShowcaseProjectCard";

interface Project extends ShowcaseProjectItem { }

const getCarRentalConfig = (project: Project): ShowcaseProjectConfig => ({
  cardDescription: project.description,
  cardTags: [
    "React.js",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "JWT",
    "bcrypt",
    "Multer",
    "Nodemailer",
    "Node-cron",
    "ImageKit",
    "Axios",
  ],
  typeLabel: "Full-Stack Web Application",
  techStackCountLabel: "14 Technologies",
  statusLabel: "Completed Project",
  durationLabel: "October 2026 – December 2026",
  keyFeatures: [
    "Architected a full-stack car rental platform using React.js, Vite, Tailwind CSS, Node.js, Express.js, and MongoDB/Mongoose, enabling responsive vehicle search and district-level filtering across all 25 districts of Sri Lanka with LKR pricing.",
    "Implemented secure authentication and authorization featuring JWT verification, bcrypt password hashing, role-based access control, and email-verified password reset flows.",
    "Developed an online booking engine for both guest and authenticated users with real-time date availability checks, automated LKR fare calculation, unique Booking ID tracking, cancellation request workflows, and PDF invoice generation.",
    "Integrated driving licence document uploads and verification using Multer and ImageKit with backend booking-approval gating, alongside verified customer ratings and reviews for completed trips.",
    "Built an Admin Dashboard for fleet management, booking and licence moderation, and revenue analytics with CSV export, supported by automated Nodemailer notifications and scheduled Node-cron pickup reminders.",
  ],
  modalTechnologies: [
    "React.js",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "JWT",
    "bcrypt",
    "Multer",
    "Nodemailer",
    "Node-cron",
    "ImageKit",
    "Axios",
  ],
  actions: [
    {
      cardLabel: "Code",
      modalLabel: "View Source Code",
      href: project.githubLink,
      icon: "github",
      variant: "outline",
    },
    {
      cardLabel: "Demo",
      modalLabel: "View Live Demo",
      href: project.viewDemo,
      icon: "external",
      variant: "gradient",
    },
  ],
});

const getMyPortfolioConfig = (project: Project): ShowcaseProjectConfig => ({
  cardDescription: project.description,
  cardTags: [
    "Next.js",
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "React Icons",
    "EmailJS",
    "React Hot Toast",
    "HTML5 Canvas",
  ],
  typeLabel: "Full-Stack / Frontend Web Application",
  techStackCountLabel: "9 Technologies",
  statusLabel: "Completed Project",
  keyFeatures: [
    "Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4, featuring a responsive layout with a floating glassmorphic navigation bar, vertical skills sidebar, and persistent Dark/Light theme switching via ThemeContext.",
    "Designed an interactive Home Page (Hero section) with an HTML5 Canvas background of tiny synchronized color-changing bouncing 5-point stars (respecting prefers-reduced-motion), an IT-themed circular profile frame, social/contact links, and direct resume PDF access.",
    "Implemented an About section with categorized service cards and technical skill badges, alongside an interactive Technical Skills section featuring top horizontal category filtering (All Skills, Frontend, Backend, Database, Other) and 3D hover cards powered by Framer Motion.",
    "Created reusable portal-based modal components for Featured Projects and a scrollable Certifications & Achievements modal, supporting fixed headers, Escape/backdrop closing, and background scroll locking.",
    "Added an animated Education timeline, a validated Contact Form integrated with EmailJS and React Hot Toast notifications, and a responsive Footer with quick contact and social links.",
  ],
  modalTechnologies: [
    "Next.js",
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "React Icons",
    "EmailJS",
    "React Hot Toast",
    "HTML5 Canvas",
  ],
  actions: [
    {
      cardLabel: "Code",
      modalLabel: "View Source Code",
      href: project.githubLink,
      icon: "github",
      variant: "outline",
    },
  ],
});

const getHostelFixConfig = (project: Project): ShowcaseProjectConfig => ({
  cardDescription: project.description,
  cardTags: [
    "React",
    "Django",
    "Python",
    "MySQL",
    "Tailwind CSS",
    "Recharts",
    "Vite",
  ],
  typeLabel: "Full-Stack Web Application",
  techStackCountLabel: "7 Technologies",
  statusLabel: "Completed Project",
  durationLabel: "Dec 2025 – Feb 2026",
  keyFeatures: [
    "Developed a full-stack hostel facility management and issue-tracking platform using a React (Vite) frontend and a Django REST API backend backed by a MySQL database.",
    "Engineered an automated maintenance request workflow enabling students to lodge categorized issue tickets (electrical, plumbing, HVAC, furniture) with priority levels, image uploads, and live status updates.",
    "Implemented a secure multi-role authentication system featuring session management and role-based access control (RBAC) across Students, Wardens, Technicians, and System Administrators.",
    "Designed a normalized MySQL database schema to manage relational data across hostels, room allocations, maintenance requests, technician assignments, repair cost logs, and audit trails.",
    "Built interactive role-specific dashboards with data visualization using Recharts and Tailwind CSS to track ticket resolution metrics, issue distribution, repair costs, and technician workloads in real time.",
  ],
  modalTechnologies: [
    "React",
    "Django",
    "Python",
    "MySQL",
    "Tailwind CSS",
    "Recharts",
    "Vite",
  ],
  actions: [
    {
      cardLabel: "Code",
      modalLabel: "View Source Code",
      href: project.githubLink,
      icon: "github",
      variant: "outline",
    },
  ],
});

const getHomlyProConfig = (project: Project): ShowcaseProjectConfig => ({
  cardDescription: project.description,
  cardTags: [
    "Flutter",
    "Dart",
    "Firebase Auth",
    "Cloud Firestore",
    "FCM",
    "Firebase Storage",
    "Provider",
  ],
  typeLabel: "Full-Stack Web & Mobile Application",
  techStackCountLabel: "7 Technologies",
  statusLabel: "Completed Project",
  durationLabel: "Nov 2025 – Mar 2026",
  keyFeatures: [
    "Developed a cross-platform home services booking application with multi-role access control for Customers, Service Technicians, and Administrators using Flutter and Firebase.",
    "Built a dynamic service booking engine with real-time schedule management, status tracking, and automated push notifications via Firebase Cloud Messaging (FCM).",
    "Implemented secure multi-role authentication and session management using Firebase Auth, supporting custom customer and technician login flows with role-based dashboard routing.",
    "Architected a scalable Cloud Firestore database schema backed by granular security rules to manage relational records across users, service categories, active bookings, and notifications.",
    "Designed an interactive Admin Analytics and Dispatch Dashboard to track active service requests, allocate technicians, and monitor real-time workforce operations.",
  ],
  modalTechnologies: [
    "Flutter",
    "Dart",
    "Firebase Auth",
    "Cloud Firestore",
    "FCM",
    "Firebase Storage",
    "Provider",
  ],
  actions: [
    {
      cardLabel: "Code",
      modalLabel: "View Source Code",
      href: project.githubLink,
      icon: "github",
      variant: "outline",
    },
  ],
});

const getPyramidEduConfig = (project: Project): ShowcaseProjectConfig => ({
  cardDescription: project.description,
  cardTags: [
    "Next.js",
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Prisma ORM",
    "JWT",
    "BCrypt",
    "Google Gemini API",
  ],
  techStackCountLabel: "10 Technologies",
  statusLabel: "Completed Project",
  keyFeatures: [
    "Architected a full-stack Smart Institute Management System using Next.js, React.js, Tailwind CSS, Node.js, and Express.js, backed by a relational PostgreSQL database managed with Prisma ORM.",
    "Designed a Student Performance Prediction module utilizing weighted assessment metrics, automated performance classification, trend analysis, personalized recommendations, and early risk alerts.",
    "Integrated the Google Gemini API to build an intelligent NLP chatbot for students and teachers, supporting academic assistance, learning material summarization, and automated question generation.",
    "Developed QR-based and manual attendance tracking with real-time validation alongside interactive dashboards for student enrollments, examinations, marks management, fee invoicing, scholarships, and payroll.",
    "Implemented secure authentication and authorization with JWT, BCrypt password hashing, and Role-Based Access Control (RBAC) across Administrator, Manager, Teacher, and Student portals.",
  ],
  modalTechnologies: [
    "Next.js",
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Prisma ORM",
    "JWT",
    "BCrypt",
    "Google Gemini API",
  ],
  actions: [
    {
      cardLabel: "Fcode",
      modalLabel: "Frontend Code",
      href: project.githubLink,
      icon: "github",
      variant: "outline",
    },
    {
      cardLabel: "Bcode",
      modalLabel: "Backend Code",
      href:
        project.backendGithubLink ||
        "https://github.com/2000kowsika/PyramidEdu_Backend",
      icon: "github",
      variant: "outline",
    },
    {
      cardLabel: "Demo",
      modalLabel: "View Live Demo",
      href: project.viewDemo,
      icon: "external",
      variant: "gradient",
    },
  ],
});

const Projects = () => {
  const { theme } = useTheme();

  return (
    <motion.section
      className={`relative w-full min-h-screen transition-colors duration-300 px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pb-16 md:pb-20 ${theme === "dark"
        ? "text-gray-100 bg-gradient-to-b from-[#0d162d] via-[#0f172a] to-[#0b1328]"
        : "text-gray-800 bg-white"
        }`}
      id="projects"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <NightModeBackdrop variant="purple" />
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={`absolute inset-0 ${theme === "dark"
            ? "bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"
            : "bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]"
            }`}
        />
      </div>

      {/* Content Container */}
      <div
        className={`relative pl-2 pr-6 sm:pl-4 sm:pr-8 md:pl-8 md:pr-16 lg:pl-16 lg:pr-28 pb-16 transition-colors duration-300 ${theme === "dark" ? "text-gray-100" : "text-gray-800"
          }`}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Featured Projects
          </motion.h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto px-4 sm:px-6">
          {(PROJECTS as Project[]).map((project, index) =>
            project.name === "Car Rental" ? (
              <ShowcaseProjectCard
                key={`${project.id}-${index}`}
                project={project}
                index={index}
                config={getCarRentalConfig(project)}
              />
            ) : project.name === "GearSphere" ? (
              <GearSphereProjectCard
                key={`${project.id}-${index}`}
                project={project}
                index={index}
              />
            ) : project.name === "PyramidEdu" ? (
              <ShowcaseProjectCard
                key={`${project.id}-${index}`}
                project={project}
                index={index}
                config={getPyramidEduConfig(project)}
              />
            ) : project.name === "HomlyPro" ? (
              <ShowcaseProjectCard
                key={`${project.id}-${index}`}
                project={project}
                index={index}
                config={getHomlyProConfig(project)}
              />
            ) : project.name === "HostelFix" ? (
              <ShowcaseProjectCard
                key={`${project.id}-${index}`}
                project={project}
                index={index}
                config={getHostelFixConfig(project)}
              />
            ) : project.name === "My Portfolio Website" ? (
              <ShowcaseProjectCard
                key={`${project.id}-${index}`}
                project={project}
                index={index}
                config={getMyPortfolioConfig(project)}
              />
            ) : (
              <motion.div
                key={`${project.id}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.3 }}
                className={`group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border flex flex-col relative ${theme === "dark"
                  ? "bg-gray-800/90 border-gray-700/50 hover:border-violet-400/70 hover:shadow-violet-500/20"
                  : "bg-gradient-to-br from-pink-50 via-violet-50 to-purple-50 border-pink-200/50 hover:border-violet-400/70 hover:shadow-violet-500/20"
                  }`}
              >
                {/* Card Hover Effect - Only in Light Mode */}
                {theme === "light" && (
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-200/40 via-violet-200/50 to-purple-200/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                )}

                {/* Image Container */}
                <motion.div
                  className="relative aspect-video overflow-hidden m-3 rounded-lg z-10"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Support both string paths and StaticImageData */}
                  {typeof project.image === "string" ? (
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover"
                    />
                  )}
                </motion.div>

                {/* Content Container */}
                <div className="px-4 pb-4 sm:px-5 sm:pb-5 space-y-3 flex-1 flex flex-col relative z-10">
                  <motion.h3
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                    className={`text-lg sm:text-xl font-semibold ${theme === "dark" ? "text-white" : "text-gray-900"
                      }`}
                  >
                    {project.name}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                    className={`text-xs sm:text-sm flex-grow leading-relaxed ${theme === "dark" ? "text-gray-300" : "text-gray-700"
                      }`}
                  >
                    {project.description}
                  </motion.p>

                  {/* Tech Stack */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.35 }}
                    className="pt-1"
                  >
                    <h4
                      className={`text-[10px] sm:text-xs font-medium mb-2 ${theme === "dark" ? "text-gray-400" : "text-gray-600"
                        }`}
                    >
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tech: string, index: number) => (
                        <motion.span
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2, delay: index * 0.1 }}
                          className={`px-2 py-1 text-[10px] font-medium rounded-full transition-all duration-300 hover:scale-105 bg-gradient-to-r from-pink-100 to-violet-100 text-violet-800 border border-pink-200/50 hover:border-violet-300 hover:from-pink-200 hover:to-violet-200`}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2"
                  >
                    <motion.a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 group bg-gradient-to-r from-pink-100 to-violet-100 text-violet-800 border border-pink-200/50 hover:border-violet-300 hover:from-pink-200 hover:to-violet-200 hover:shadow-lg hover:shadow-violet-200/50`}
                    >
                      <FiGithub className="text-base group-hover:rotate-12 transition-transform duration-300" />
                      GitHub
                      <MdArrowOutward className="text-base group-hover:translate-x-1 transition-transform duration-300" />
                    </motion.a>
                    <motion.a
                      href={project.viewDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center  justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 group bg-gradient-to-r from-violet-500 to-pink-500 text-white border border-violet-400 hover:from-violet-600 hover:to-pink-600 hover:shadow-lg hover:shadow-violet-300/50`}
                    >
                      <FiExternalLink className="text-base group-hover:rotate-12 transition-transform duration-300" />
                      Demo
                      <MdArrowOutward className="text-base group-hover:translate-x-1 transition-transform duration-300" />
                    </motion.a>
                  </motion.div>
                </div>
              </motion.div>
            )
          )}
        </div>
      </div>
    </motion.section>
  );
};

export default Projects;

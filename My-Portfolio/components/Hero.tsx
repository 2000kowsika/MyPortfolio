"use client";

import { HERO, SOCIAL_MEDIA_LINKS } from "@/constants";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import profileImg from "@/assets/profile-cutout.png";
import Image from "next/image";
import { useTheme } from "@/contexts/ThemeContext";

const Hero = () => {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  interface Star {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    rotation: number;
    rotationSpeed: number;
  }

  const starsRef = useRef<Star[]>([]);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const animationRef = useRef<number | null>(null);

  // Handle smooth scroll to contact section
  const handleHireMeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.getElementById("contact");
    if (targetElement) {
      const navbarHeight = 100; // Same offset as navbar
      const elementPosition = targetElement.offsetTop - navbarHeight;

      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Synchronized color sequence: Blue -> Purple -> Pink -> Cyan -> Violet
    const STAR_COLORS: Array<{
      main: [number, number, number];
      inner: [number, number, number];
    }> = [
        { main: [59, 130, 246], inner: [147, 197, 253] },  // Blue
        { main: [168, 85, 247], inner: [216, 180, 254] },  // Purple
        { main: [236, 72, 153], inner: [249, 168, 212] },  // Pink
        { main: [6, 182, 212], inner: [103, 232, 249] },   // Cyan
        { main: [139, 92, 246], inner: [196, 181, 253] },  // Violet
      ];

    const lerpChannel = (a: number, b: number, t: number) =>
      Math.round(a + (b - a) * t);

    const getSynchronizedColors = (elapsedMs: number) => {
      const stepDuration = 2800; // 2.0s hold + 0.8s smooth transition
      const totalSteps = STAR_COLORS.length;
      const stepIndex = Math.floor(elapsedMs / stepDuration) % totalSteps;
      const nextIndex = (stepIndex + 1) % totalSteps;
      const progress = (elapsedMs % stepDuration) / stepDuration;

      // Hold pure color for 70% of interval, then smoothly transition over remaining 30%
      const rawT = progress < 0.7 ? 0 : (progress - 0.7) / 0.3;
      const t = rawT * rawT * (3 - 2 * rawT);

      const cur = STAR_COLORS[stepIndex];
      const nxt = STAR_COLORS[nextIndex];

      const mainRgb = `rgb(${lerpChannel(cur.main[0], nxt.main[0], t)}, ${lerpChannel(
        cur.main[1],
        nxt.main[1],
        t
      )}, ${lerpChannel(cur.main[2], nxt.main[2], t)})`;

      const innerRgb = `rgb(${lerpChannel(cur.inner[0], nxt.inner[0], t)}, ${lerpChannel(
        cur.inner[1],
        nxt.inner[1],
        t
      )}, ${lerpChannel(cur.inner[2], nxt.inner[2], t)})`;

      return { mainRgb, innerRgb };
    };

    const drawFivePointStar = (
      x: number,
      y: number,
      outerRadius: number,
      innerRadius: number,
      rotation: number
    ) => {
      const points = 5;
      ctx.beginPath();
      for (let i = 0; i < points * 2; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = rotation + (i * Math.PI) / points - Math.PI / 2;
        const px = x + Math.cos(angle) * radius;
        const py = y + Math.sin(angle) * radius;
        if (i === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.closePath();
    };

    const renderStars = (mainColor: string, innerColor: string) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      starsRef.current.forEach((star) => {
        ctx.save();
        ctx.globalAlpha = 0.88;

        // Subtle neon glow matching current synchronized color
        ctx.shadowColor = mainColor;
        ctx.shadowBlur = 8;
        ctx.fillStyle = mainColor;
        drawFivePointStar(star.x, star.y, star.size, star.size * 0.45, star.rotation);
        ctx.fill();

        // Crisp bright inner core
        ctx.shadowBlur = 0;
        ctx.fillStyle = innerColor;
        drawFivePointStar(
          star.x,
          star.y,
          star.size * 0.48,
          star.size * 0.22,
          star.rotation
        );
        ctx.fill();

        ctx.restore();
      });
    };

    // Set canvas size
    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const parent = canvas.parentElement;
      if (parent) {
        const parentRect = parent.getBoundingClientRect();
        canvas.width = parentRect.width;
        canvas.height = parentRect.height;
        canvas.style.width = `${parentRect.width}px`;
        canvas.style.height = `${parentRect.height}px`;
      } else {
        canvas.width = rect.width;
        canvas.height = rect.height;
      }
    };

    updateCanvasSize();

    // Create tiny stars
    const createStars = () => {
      starsRef.current = [];
      const starDensity = (canvas.width * canvas.height) / 14000;
      const numberOfStars = Math.max(40, Math.min(85, Math.floor(starDensity)));

      for (let i = 0; i < numberOfStars; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.4 + Math.random() * 0.8;
        starsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 4 + Math.random() * 1.5, // Tiny star radius (~same size as previous dots)
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.03,
        });
      }
    };

    createStars();

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const startTime = performance.now();

    // Animation loop
    const animate = (now: number) => {
      if (motionQuery.matches) {
        const initialColors = getSynchronizedColors(0);
        renderStars(initialColors.mainRgb, initialColors.innerRgb);
        animationRef.current = null;
        return;
      }

      const { mainRgb, innerRgb } = getSynchronizedColors(now - startTime);

      starsRef.current.forEach((star) => {
        // Gentle mouse repulsion
        const dx = mouseRef.current.x - star.x;
        const dy = mouseRef.current.y - star.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120 && distance > 0) {
          const force = (120 - distance) / 120;
          star.vx -= (dx / distance) * force * 0.6;
          star.vy -= (dy / distance) * force * 0.6;
        }

        // Update position and gentle rotation
        star.x += star.vx;
        star.y += star.vy;
        star.rotation += star.rotationSpeed;

        // Bounce cleanly off screen boundaries
        if (star.x <= star.size || star.x >= canvas.width - star.size) {
          star.vx *= -1;
          star.x = Math.max(star.size, Math.min(canvas.width - star.size, star.x));
        }
        if (star.y <= star.size || star.y >= canvas.height - star.size) {
          star.vy *= -1;
          star.y = Math.max(star.size, Math.min(canvas.height - star.size, star.y));
        }

        // Keep speed smooth and continuous without stalling or overspeeding
        star.vx *= 0.995;
        star.vy *= 0.995;
        star.vx += (Math.random() - 0.5) * 0.04;
        star.vy += (Math.random() - 0.5) * 0.04;

        const speed = Math.sqrt(star.vx * star.vx + star.vy * star.vy);
        if (speed > 1.8) {
          star.vx = (star.vx / speed) * 1.8;
          star.vy = (star.vy / speed) * 1.8;
        } else if (speed < 0.35) {
          const boostAngle = Math.random() * Math.PI * 2;
          star.vx += Math.cos(boostAngle) * 0.2;
          star.vy += Math.sin(boostAngle) * 0.2;
        }
      });

      renderStars(mainRgb, innerRgb);
      animationRef.current = requestAnimationFrame(animate);
    };

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleResize = () => {
      updateCanvasSize();
      createStars();
      if (motionQuery.matches) {
        const initialColors = getSynchronizedColors(0);
        renderStars(initialColors.mainRgb, initialColors.innerRgb);
      }
    };

    const handleMotionChange = () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);
    motionQuery.addEventListener("change", handleMotionChange);
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      motionQuery.removeEventListener("change", handleMotionChange);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <section
      className={`relative w-full min-h-screen transition-colors duration-300 overflow-hidden flex items-center justify-center
        text-gray-800 dark:text-gray-100 bg-transparent`}
      id="hero"
    >
      {/* Interactive Synchronized Color-Changing Stars Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          zIndex: 0,
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
        }}
      />

      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 1 }}>
        <div
          className={`absolute inset-0 ${theme === "dark"
            ? "bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"
            : "bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]"
            }`}
        />
      </div>

      <div
        className="relative w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 xl:px-10 pt-32 sm:pt-36 md:pt-36 lg:pt-40 pb-16 md:pb-24"
        style={{ zIndex: 10 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-[minmax(0,1fr)_auto] gap-6 lg:gap-8 xl:gap-10 items-center">
          {/* Left Side: Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-20 w-full md:col-span-7 lg:col-auto text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6 sm:mb-8"
            >
              {/* Main greeting heading now uses CSS var foreground for consistent theming */}
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 text-[var(--foreground)] tracking-tight flex items-baseline gap-2.5 sm:gap-3.5">
                <span>Hello</span>
                <span className="inline-flex items-center gap-1.5 sm:gap-2" aria-hidden="true">
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 bg-blue-500 inline-block" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 bg-blue-500 inline-block" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 bg-blue-500 inline-block" />
                </span>
              </h1>

              <div className="relative block mb-4 sm:mb-6">
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold text-[var(--foreground)]/90 tracking-tight flex items-center justify-start gap-3 sm:gap-4">
                  <div className="w-8 h-[2px] bg-blue-500"></div>
                  I&apos;m {HERO.name}
                  <div className="w-8 h-[2px] bg-blue-500"></div>
                </h2>
              </div>

              <h3 className="block w-fit pr-1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide mb-6 sm:mb-8 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent lg:whitespace-nowrap">
                {HERO.greet}
              </h3>

              <p
                className={`text-lg sm:text-xl max-w-2xl mb-8 transition-colors duration-300 ${theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
              >
                {HERO.description}
              </p>
            </motion.div>

            {/* Social Media Links */}
            <motion.div
              className="flex items-center justify-start gap-4 sm:gap-6 mb-8 sm:mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {SOCIAL_MEDIA_LINKS.map((link, index) => (
                <motion.a
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  href={link.href}
                  key={index}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={`Visit ${link.href}`}
                  className={`p-2 rounded-lg transition-colors text-xl sm:text-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500/60 focus:ring-offset-transparent ${theme === "dark"
                    ? "bg-gray-800/80 hover:bg-gray-700 text-gray-200 hover:text-white"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900"
                    }`}
                >
                  {link.icon}
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              className="flex flex-wrap justify-start gap-3 sm:gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                onClick={handleHireMeClick}
                className="group flex items-center gap-2 px-6 sm:px-8 py-3 bg-blue-500 text-white rounded-full text-sm sm:text-base font-medium hover:bg-blue-600 transition-all duration-300"
              >
                Hire Me
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/Kowsika-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-2 px-6 sm:px-8 py-3 border border-blue-500 rounded-full text-sm sm:text-base font-medium transition-all duration-300 ${theme === "dark"
                  ? "text-blue-400 hover:bg-blue-400 hover:text-gray-900"
                  : "text-blue-500 hover:bg-blue-500 hover:text-white"
                  }`}
              >
                My Resume
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Side: Profile Image with Contained IT-Themed Circular Background */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex md:col-span-5 lg:col-auto items-center justify-center mt-8 md:mt-0"
          >
            {/* Outer Smooth Gradient Border + Subtle Glow */}
            <div
              className={`relative w-[272px] h-[272px] sm:w-[300px] sm:h-[300px] md:w-[276px] md:h-[276px] lg:w-[310px] lg:h-[310px] xl:w-[392px] xl:h-[392px] rounded-full p-[4px] sm:p-[5px] bg-gradient-to-tr from-blue-500 via-purple-500 to-cyan-400 transition-shadow duration-300 ${theme === "dark"
                ? "shadow-[0_0_36px_rgba(59,130,246,0.32),0_0_16px_rgba(6,182,212,0.2)]"
                : "shadow-[0_12px_34px_rgba(59,130,246,0.22),0_4px_14px_rgba(139,92,246,0.16)]"
                }`}
            >
              {/* Clean Theme-Matched Inner Ring */}
              <div
                className={`w-full h-full rounded-full p-[3px] transition-colors duration-300 ${theme === "dark" ? "bg-[#0f172a]" : "bg-white"
                  }`}
              >
                {/* Circular Clipping Mask: IT Background & Photo Strictly Inside */}
                <div
                  className={`relative w-full h-full rounded-full overflow-hidden transition-colors duration-300 ${theme === "dark"
                    ? "bg-[radial-gradient(circle_at_50%_42%,rgba(56,189,248,0.26)_0%,rgba(99,102,241,0.22)_38%,rgba(15,23,42,0.96)_76%,#090f24_100%)]"
                    : "bg-[radial-gradient(circle_at_50%_42%,#ffffff_0%,#e0f2fe_46%,#ede9fe_80%,#cffafe_100%)]"
                    }`}
                >
                  {/* Subtle IT-Themed Graphics Strictly Contained Inside the Circle */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 400"
                    className="pointer-events-none absolute inset-0 w-full h-full select-none"
                    fill="none"
                  >
                    <defs>
                      <linearGradient id="innerCircleTech" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={theme === "dark" ? "#38bdf8" : "#2563eb"} />
                        <stop offset="50%" stopColor={theme === "dark" ? "#818cf8" : "#7c3aed"} />
                        <stop offset="100%" stopColor={theme === "dark" ? "#22d3ee" : "#0891b2"} />
                      </linearGradient>
                      <pattern id="techDotGrid" width="22" height="22" patternUnits="userSpaceOnUse">
                        <circle
                          cx="2"
                          cy="2"
                          r="1.1"
                          fill={theme === "dark" ? "#7dd3fc" : "#3b82f6"}
                          opacity={theme === "dark" ? "0.22" : "0.18"}
                        />
                      </pattern>
                    </defs>

                    {/* Subtle dot matrix inside circle */}
                    <circle cx="200" cy="200" r="196" fill="url(#techDotGrid)" />

                    {/* Subtle inner orbital network ring */}
                    <circle
                      cx="200"
                      cy="200"
                      r="172"
                      stroke="url(#innerCircleTech)"
                      strokeWidth="1.2"
                      strokeDasharray="6 7"
                      opacity={theme === "dark" ? "0.45" : "0.3"}
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="146"
                      stroke="url(#innerCircleTech)"
                      strokeWidth="0.9"
                      strokeDasharray="18 12"
                      opacity={theme === "dark" ? "0.28" : "0.2"}
                    />

                    {/* Digital circuit traces & network nodes (left & right framing) */}
                    <g
                      stroke="url(#innerCircleTech)"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity={theme === "dark" ? "0.55" : "0.38"}
                    >
                      {/* Upper-left circuit */}
                      <path d="M 30 148 L 68 148 L 94 122 L 116 122" />
                      <circle cx="119" cy="122" r="3" fill={theme === "dark" ? "#38bdf8" : "#2563eb"} />
                      <path d="M 46 106 L 78 106 L 98 86" />
                      <circle cx="101" cy="83" r="2.5" fill={theme === "dark" ? "#a78bfa" : "#7c3aed"} />

                      {/* Upper-right circuit */}
                      <path d="M 370 148 L 332 148 L 306 122 L 284 122" />
                      <circle cx="281" cy="122" r="3" fill={theme === "dark" ? "#22d3ee" : "#0891b2"} />
                      <path d="M 354 106 L 322 106 L 302 86" />
                      <circle cx="299" cy="83" r="2.5" fill={theme === "dark" ? "#38bdf8" : "#2563eb"} />

                      {/* Mid-left & mid-right network connections */}
                      <path d="M 20 198 L 54 198 L 74 218" />
                      <circle cx="77" cy="221" r="2.5" fill={theme === "dark" ? "#22d3ee" : "#0891b2"} />
                      <path d="M 380 198 L 346 198 L 326 218" />
                      <circle cx="323" cy="221" r="2.5" fill={theme === "dark" ? "#a78bfa" : "#7c3aed"} />
                    </g>

                    {/* Subtle coding symbols positioned in visible outer-circle areas */}
                    <g
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
                      fontSize="13"
                      fontWeight="600"
                      fill={theme === "dark" ? "#7dd3fc" : "#2563eb"}
                      opacity={theme === "dark" ? "0.5" : "0.38"}
                    >
                      <text x="58" y="84">&lt;/&gt;</text>
                      <text x="316" y="84">{`{ }`}</text>
                      <text x="34" y="178">01</text>
                      <text x="344" y="178">=&gt;</text>
                    </g>
                  </svg>

                  {/* Centered Unmodified Profile Photo */}
                  <Image
                    src={profileImg}
                    alt={`${HERO.name} profile`}
                    fill
                    priority
                    sizes="(max-width: 640px) 272px, (max-width: 768px) 300px, (max-width: 1024px) 276px, (max-width: 1280px) 332px, 392px"
                    className="z-10 object-cover object-top translate-y-1.5 select-none"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default Hero;

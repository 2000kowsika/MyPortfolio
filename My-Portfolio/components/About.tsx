"use client";
import React from "react";
import { motion } from "framer-motion";
import { FiMonitor, FiLayers } from "react-icons/fi";
import { FaMobileAlt } from "react-icons/fa";
import { useTheme } from "@/contexts/ThemeContext";
import NightModeBackdrop from "./NightModeBackdrop";

const services = [
  {
    icon: <FiMonitor className="w-8 h-8" />,
    title: "Website Development",
    description:
      "Designing and developing responsive, user-friendly websites using modern web technologies.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: <FaMobileAlt className="w-7 h-7" />,
    title: "Mobile App Development",
    description:
      "Developing smooth, user-friendly mobile applications using modern mobile development technologies.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: <FiLayers className="w-7 h-7" />,
    title: "Full Stack Architecture",
    description:
      "Building complete full-stack applications by integrating frontend, backend, APIs, databases, and server logic.",
    color: "from-orange-500 to-red-500",
  },
];

const roleBadges = [
  "Full-Stack Developer (Web & Mobile)",
  "B.Sc (Hons) CST Scholar",
];

const aboutSkills = [
  "React.js",
  "Next.js",
  "React Native",
  "Node.js",
  "Express.js",
  "Spring Boot",
  "Django",
  "PHP",
  "MySQL",
  "MongoDB",
  "Python",
  "Java",
  "Tailwind CSS",
  "UI/UX Design",
];

// const stats = [
//   {
//     number: "03",
//     suffix: "+",
//     text: "Completed Projects",
//     icon: "🎯"
//   },
//   {
//     number: "95",
//     suffix: "%",
//     text: "Client satisfaction",
//     icon: "⭐"
//   },
//   {
//     number: "01",
//     suffix: "+",
//     text: "Years of experience",
//     icon: "💫"
//   }
// ];

const About = () => {
  const { theme } = useTheme();

  return (
    <section
      className={`relative w-full min-h-screen transition-colors duration-300 pt-10 pb-12 sm:pb-16 md:pb-20 ${
        theme === "dark"
          ? "bg-gradient-to-b from-[#0b1224] via-[#0f172a] to-[#0b1329]"
          : "bg-transparent"
      }`}
      id="about"
    >
      <NightModeBackdrop variant="blue" />
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={`absolute inset-0 ${
            theme === "dark"
              ? "bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"
              : "bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]"
          }`}
        />
      </div>

      {/* Content Container */}
      <div
        className={`relative pl-2 pr-6 sm:pl-4 sm:pr-8 md:pl-8 md:pr-16 lg:pl-16 lg:pr-28 pb-16 transition-colors duration-300 ${
          theme === "dark" ? "text-gray-100" : "text-gray-800"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 px-4"
        >
          <motion.h2
            className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            About me
          </motion.h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start max-w-5xl mx-auto">
          {/* Services Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative pt-4"
          >
            <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500" />

            <div className="space-y-12">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  className="relative flex gap-4 items-start pl-16 group"
                >
                  <div className="absolute left-0 w-16 h-16 flex items-center justify-center">
                    <div
                      className={`absolute w-4 h-4 rounded-full bg-gradient-to-br ${service.color} shadow-lg shadow-blue-500/50`}
                    />
                    <div
                      className={`absolute w-3 h-3 rounded-full bg-gradient-to-br ${service.color} animate-ping opacity-75`}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex gap-4 items-center">
                      <div
                        className={`p-3 rounded-lg backdrop-blur-sm transition-all duration-300 shadow-lg group-hover:bg-gradient-to-br ${
                          service.color
                        } group-hover:bg-opacity-10 group-hover:border-blue-300/50 ${
                          theme === "dark"
                            ? "bg-gray-800/80 border-gray-600"
                            : "bg-white/80 border-gray-200"
                        }`}
                      >
                        <div
                          className={`transition-colors duration-300 group-hover:text-white ${
                            theme === "dark" ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          {service.icon}
                        </div>
                      </div>
                      <h3
                        className={`text-xl sm:text-2xl font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}
                      >
                        {service.title}
                      </h3>
                    </div>
                    <p
                      className={`pl-[52px] transition-colors duration-300 ${
                        theme === "dark"
                          ? "text-gray-400 group-hover:text-gray-300"
                          : "text-gray-600 group-hover:text-gray-700"
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-5 px-1 sm:px-2 pt-4"
          >
            {/* 1. Two Top Buttons on the Same Horizontal Line */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3">
              {roleBadges.map((badge) => (
                <button
                  key={badge}
                  type="button"
                  className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border whitespace-nowrap transition-all duration-300 ${
                    theme === "dark"
                      ? "bg-blue-500/10 text-blue-300 border-blue-500/30 hover:bg-blue-500/20 hover:border-blue-400/60"
                      : "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100/80 hover:border-blue-400/70"
                  }`}
                >
                  {badge}
                </button>
              ))}
            </div>

            <motion.div
              className={`p-6 rounded-xl border backdrop-blur-sm hover:border-blue-400/50 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-500/10 ${
                theme === "dark"
                  ? "bg-gray-800/80 border-gray-600/70"
                  : "bg-white/80 border-gray-200"
              }`}
              whileHover={{ scale: 1.01 }}
            >
              {/* 2. Self-Introduction Heading */}
              <h3
                className={`text-xl sm:text-2xl font-bold leading-snug mb-4 transition-colors duration-300 ${
                  theme === "dark" ? "text-white" : "text-gray-900"
                }`}
              >
                Creating impactful digital experiences through Web &amp; Mobile
                Development
              </h3>

              {/* 3. First Paragraph */}
              <p
                className={`text-base leading-relaxed mb-4 transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-300" : "text-gray-700"
                }`}
              >
                I’m a dedicated Full Stack Developer and Computer Science
                undergraduate at{" "}
                <strong
                  className={
                    theme === "dark" ? "text-white font-semibold" : "text-gray-900 font-semibold"
                  }
                >
                  Uva Wellassa University of Sri Lanka
                </strong>
                . I’m passionate about turning innovative ideas into practical
                digital products by combining technical knowledge,
                problem-solving, and creative thinking.
              </p>

              {/* 4. Second Paragraph */}
              <p
                className={`text-base leading-relaxed mb-6 transition-colors duration-300 ${
                  theme === "dark" ? "text-gray-300" : "text-gray-700"
                }`}
              >
                My expertise covers both frontend and backend development,
                enabling me to build complete web and mobile applications. I
                work with technologies such as{" "}
                <strong
                  className={
                    theme === "dark" ? "text-white font-semibold" : "text-gray-900 font-semibold"
                  }
                >
                  React, Next.js, Node.js, Express.js, Spring Boot, Django, PHP,
                  React Native, MySQL, MongoDB, and Tailwind CSS
                </strong>
                . In addition to software development, my knowledge of{" "}
                <strong
                  className={
                    theme === "dark" ? "text-white font-semibold" : "text-gray-900 font-semibold"
                  }
                >
                  UI/UX Design
                </strong>{" "}
                helps me create intuitive interfaces and improve user
                experiences. I aim to develop efficient, responsive, and
                maintainable applications with a strong focus on quality and
                usability.
              </p>

              {/* 5. Technology Skills – Individual Buttons */}
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {aboutSkills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-all duration-300 hover:scale-105 ${
                      theme === "dark"
                        ? "bg-gray-900/70 text-gray-200 border-gray-700 hover:border-blue-400/60 hover:text-blue-300 hover:bg-blue-500/10"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-400/60 hover:text-blue-600 hover:bg-blue-50/80"
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Stats
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  className="p-4 rounded-lg bg-[#112240] border border-gray-800 hover:border-blue-500/50 transition-all duration-300 group"
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2 transform group-hover:scale-110 transition-transform duration-300">
                      {stat.icon}
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-2">
                       {stat.number}
                      <span className="text-white">{stat.suffix}</span>
                    </div>
                    <p className="text-sm sm:text-base text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                      {stat.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

"use client";
import { skillsData } from '@/constants';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCode, FiServer, FiDatabase, FiTool, FiLayers } from 'react-icons/fi';
import Image from 'next/image';
import { useTheme } from '@/contexts/ThemeContext';
import CertificatesSection from './CertificatesSection';
import NightModeBackdrop from './NightModeBackdrop';



const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 120, damping: 14 },
  },
};

const categoryTransitionVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

const categories = [
  { id: "frontend", label: "Frontend", icon: <FiCode className="w-5 h-5" />, color: "from-blue-500 to-cyan-500", skillsIndex: 0 },
  { id: "backend", label: "Backend", icon: <FiServer className="w-5 h-5" />, color: "from-purple-500 to-pink-500", skillsIndex: 1 },
  { id: "database", label: "Database", icon: <FiDatabase className="w-5 h-5" />, color: "from-orange-500 to-red-500", skillsIndex: 2 },
  { id: "custom", label: "Other", icon: <FiTool className="w-5 h-5" />, color: "from-green-500 to-emerald-500", skillsIndex: 3 },
];

const navCategories = [
  {
    id: "all",
    label: "All Skills",
    icon: <FiLayers className="w-5 h-5" />,
    color: "from-blue-500 via-purple-500 to-pink-500",
  },
  ...categories,
];

const Skills = () => {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);

  const visibleCategories =
    selectedCategory === "all"
      ? categories
      : categories.filter((category) => category.id === selectedCategory);

  return (
    <motion.section
      className={`relative w-full min-h-screen transition-colors duration-300 pt-10 pb-12 sm:pb-16 md:pb-20 overflow-hidden ${
        theme === 'dark'
          ? 'bg-gradient-to-b from-[#0b1329] via-[#111c36] to-[#0d162d]'
          : 'bg-transparent'
      }`}
      id="skills"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.1 }}
    >

      <NightModeBackdrop variant="cyan" />
      {/* Animated background effects - same as About section */}
      <motion.div 
        className="absolute inset-0 overflow-hidden z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <div
          className={`absolute inset-0 ${
            theme === 'dark'
              ? 'bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]'
              : 'bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]'
          }`}
        />
      </motion.div>

      {/* Content Container */}
      <div className={`relative z-20 pl-2 pr-6 sm:pl-4 sm:pr-8 lg:pl-6 lg:pr-12 pb-16 transition-colors duration-300 ${
        theme === 'dark' ? 'text-gray-100' : 'text-gray-800'
      }`}>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative max-w-6xl mx-auto perspective-1000 px-2 sm:px-4"
      >
        {/* Section Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Technical Skills
          </motion.h2>
          <motion.div
            className="w-16 sm:w-20 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full mb-3 sm:mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            viewport={{ once: true }}
          />
          <motion.p
            className={`text-sm sm:text-base max-w-2xl mx-auto px-3 sm:px-4 transition-colors duration-300 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            viewport={{ once: true }}
          >
            A showcase of my technical expertise and the tools I use to build amazing web applications
          </motion.p>
        </motion.div>

        {/* Top Horizontal Category Filter Buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {navCategories.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <motion.button
                key={category.id}
                type="button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm md:text-base border backdrop-blur-md transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? `bg-gradient-to-r ${category.color} text-white border-transparent shadow-lg shadow-blue-500/20`
                    : theme === 'dark'
                      ? 'bg-gray-800/60 hover:bg-gray-700/70 text-gray-300 hover:text-white border-gray-700/60 hover:border-blue-400/50 shadow-md'
                      : 'bg-white/70 hover:bg-white text-gray-700 hover:text-gray-900 border-gray-200/80 hover:border-blue-400/60 shadow-sm hover:shadow-md'
                }`}
              >
                <span className={isSelected ? 'text-white' : ''}>
                  {category.icon}
                </span>
                <span>{category.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skills Content Below Navigation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            variants={categoryTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="space-y-8"
          >
            {visibleCategories.map((category) => {
              const categorySkills = skillsData[category.skillsIndex];
              return (
                <div key={category.id} className="space-y-5">
                  {/* Category Header */}
                  <div className={`rounded-2xl p-5 sm:p-6 backdrop-blur-lg border transition-all duration-300 shadow-xl ${
                    theme === 'dark'
                      ? 'bg-gray-800/30 border-gray-700/30'
                      : 'bg-white/30 border-gray-200/30'
                  }`}>
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color}`}>
                        <span className="text-white text-xl">
                          {category.icon}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">
                          <span className={`bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                            {category.label} Development
                          </span>
                        </h3>
                        <p className={`text-sm ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {categorySkills.length} technologies and tools
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <motion.div
                    className="perspective-1000 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 md:gap-4"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {categorySkills.map((tech, index) => {
                      const isHovered = hoveredSkill === tech.id;
                      return (
                        <motion.div
                          key={`${category.id}-${tech.id}`}
                          variants={itemVariants}
                          transition={{ delay: index * 0.03 }}
                          onHoverStart={() => setHoveredSkill(tech.id)}
                          onHoverEnd={() => setHoveredSkill(null)}
                          className={`relative group card-3d shadow-3d shadow-3d-hover p-3 sm:p-4 rounded-lg backdrop-blur-lg transition-all duration-500
                            border transform-gpu cursor-pointer overflow-hidden shadow-lg
                            ${isHovered ? 'shadow-lg shadow-blue-500/20 border-blue-300/50 scale-105' : ''}
                            ${
                              theme === 'dark'
                                ? 'bg-gray-800/40 border-gray-600/30 hover:bg-gray-700/50'
                                : 'bg-white/40 border-gray-200/30 hover:bg-gray-50/50'
                            }`}
                          style={{
                            transformStyle: 'preserve-3d',
                          }}
                        >
                          <div className="flex flex-col items-center justify-center gap-2 relative z-10" style={{ transform: 'translateZ(20px)' }}>
                            <motion.div
                              animate={{
                                scale: isHovered ? 1.2 : 1,
                                rotateY: isHovered ? 10 : 0,
                                rotateX: isHovered ? 5 : 0,
                                translateZ: isHovered ? 30 : 0,
                              }}
                              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                              className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 relative"
                              style={{ transformStyle: 'preserve-3d' }}
                            >
                              <Image
                                src={tech.icon}
                                alt={tech.name}
                                fill
                                className="object-contain filter group-hover:brightness-110 transition-all duration-300"
                                sizes="(max-width: 640px) 32px, (max-width: 768px) 40px, 48px"
                              />
                            </motion.div>
                            <p
                              className={`text-xs font-medium text-center transition-colors ${
                                theme === 'dark'
                                  ? 'text-gray-300 group-hover:text-gray-100'
                                  : 'text-gray-700 group-hover:text-gray-800'
                              }`}
                            >
                              {tech.name}
                            </p>
                          </div>

                          {/* 3D Gradient overlay on hover */}
                          <div
                            className={`absolute inset-0 rounded-xl bg-gradient-to-br ${category.color} opacity-0 
                          group-hover:opacity-20 transition-all duration-500 pointer-events-none`}
                            style={{ transform: 'translateZ(5px)' }}
                          />
                          
                          {/* 3D Depth highlight */}
                          <div
                            className={`absolute inset-0 rounded-xl transition-all duration-500 pointer-events-none
                              ${isHovered
                                ? 'bg-gradient-to-tr from-white/10 via-transparent to-white/5' 
                                : 'opacity-0'
                              }`}
                            style={{ transform: 'translateZ(10px)' }}
                          />
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
        </motion.div>

        {/* Certificates Card & Modal Clearly Below Skills Section */}
        <div className="relative max-w-6xl mx-auto px-2 sm:px-4">
          <CertificatesSection />
        </div>
      </div>
    </motion.section>
  );
};

export default Skills;

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import type { Skills as SkillsType, Skill } from "@/types/portfolio";

interface SkillsProps {
  skills: SkillsType;
}

type Category = "frontend" | "uiLibraries" | "backend" | "database" | "tools";

const categories: { key: Category; label: string; color: string }[] = [
  { key: "frontend", label: "Frontend", color: "from-indigo-500 to-blue-500" },
  { key: "uiLibraries", label: "UI Libraries", color: "from-purple-500 to-pink-500" },
  { key: "backend", label: "Backend", color: "from-green-500 to-teal-500" },
  { key: "database", label: "Database", color: "from-orange-500 to-amber-500" },
  { key: "tools", label: "Tools", color: "from-cyan-500 to-sky-500" },
];

function SkillCard({ skill, index, color }: { skill: Skill; index: number; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="group relative p-4 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/30 transition-all shadow-sm hover:shadow-xl hover:shadow-indigo-500/10"
    >
      {/* Top accent bar */}
      <div className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${color} rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/5 group-hover:to-purple-500/5 transition-all" />

      <div className="relative">
        {/* Icon */}
        <motion.div
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
          className="text-3xl mb-3 select-none"
        >
          {skill.icon}
        </motion.div>

        {/* Name */}
        <div className="font-semibold text-slate-900 dark:text-white text-sm mb-3">
          {skill.name}
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500 dark:text-slate-400">Proficiency</span>
            <span className={`text-xs font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
              {skill.level}%
            </span>
          </div>
          <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${skill.level}%` }}
              transition={{ duration: 1, delay: index * 0.05 + 0.3, ease: "easeOut" }}
              className={`h-full bg-gradient-to-r ${color} rounded-full`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills({ skills }: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("frontend");

  const activeSkills = skills[activeCategory] || [];
  const activeMeta = categories.find((c) => c.key === activeCategory)!;

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-indigo-500/5 dark:bg-indigo-500/3 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-purple-500/5 dark:bg-purple-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Skills & Technologies"
          title="My Tech"
          highlight="Arsenal"
          description="A curated set of tools and technologies I use to craft exceptional digital experiences."
        />

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeCategory === cat.key
                  ? "text-white shadow-lg"
                  : "text-slate-800 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/30"
              }`}
            >
              {activeCategory === cat.key && (
                <motion.div
                  layoutId="activeCat"
                  className={`absolute inset-0 bg-gradient-to-r ${cat.color} rounded-xl`}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative">{cat.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
            >
              {activeSkills.map((skill, i) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  index={i}
                  color={activeMeta.color}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom floating tech showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 p-8"
        >
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "24px 24px"
            }}
          />
          <div className="relative text-center">
            <h3 className="text-white font-bold text-xl mb-2">Always Learning & Growing</h3>
            <p className="text-indigo-100 text-sm max-w-lg mx-auto">
              Technology evolves fast. I stay current with the latest tools, patterns, and best practices to deliver modern, future-proof solutions.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

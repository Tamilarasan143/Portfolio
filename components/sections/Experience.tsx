"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, MapPin, Calendar, ChevronRight, Trophy, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import type { Experience as ExperienceType } from "@/types/portfolio";

interface ExperienceProps {
  experience: ExperienceType[];
}

function ExperienceCard({ exp, index }: { exp: ExperienceType; index: number }) {
  const isLeft = index % 2 === 0;
  const cardColors = [
    "from-indigo-500 to-blue-500",
    "from-purple-500 to-pink-500",
    "from-cyan-500 to-teal-500",
  ];
  const color = cardColors[index % cardColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative flex items-start gap-6 ${isLeft ? "lg:flex-row" : "lg:flex-row-reverse"} flex-col`}
    >
      {/* For desktop: takes half width */}
      <div className="lg:w-[calc(50%-2rem)] w-full">
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          className="group relative p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/30 transition-all shadow-sm hover:shadow-xl hover:shadow-indigo-500/10"
        >
          {/* Top gradient bar */}
          <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${color} rounded-t-2xl`} />

          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center shadow-md`}>
                  <Briefcase className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-wider">
                  {exp.type}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{exp.role}</h3>
              <p className={`text-sm font-semibold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
                {exp.company}
              </p>
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-3 mb-4">
            <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              {exp.duration}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
              <MapPin className="w-3.5 h-3.5" />
              {exp.location}
            </div>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-400 leading-relaxed mb-4">
            {exp.description}
          </p>

          {/* Key Responsibilities */}
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              Key Contributions
            </h4>
            <ul className="space-y-1.5">
              {exp.responsibilities.slice(0, 3).map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-400">
                  <ChevronRight className="w-3 h-3 mt-0.5 text-indigo-400 flex-shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          {/* Achievements */}
          {exp.achievements.length > 0 && (
            <div className="mb-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 mb-1.5">
                <Trophy className="w-3.5 h-3.5" />
                Key Achievements
              </div>
              {exp.achievements.slice(0, 1).map((a, i) => (
                <div key={i} className="flex items-start gap-1.5 text-xs text-amber-700 dark:text-amber-300">
                  <CheckCircle2 className="w-3 h-3 mt-0.5 flex-shrink-0" />
                  {a}
                </div>
              ))}
            </div>
          )}

          {/* Technologies */}
          <div className="flex flex-wrap gap-1.5">
            {exp.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400 rounded-lg"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Center — Timeline dot (desktop only) */}
      <div className="hidden lg:flex flex-col items-center flex-shrink-0 w-16">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.3, type: "spring", stiffness: 300 }}
          className={`relative w-10 h-10 rounded-full bg-gradient-to-br ${color} flex items-center justify-center shadow-lg z-10`}
        >
          <span className="text-white font-bold text-sm">{index + 1}</span>
          <motion.div
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
            className={`absolute inset-0 rounded-full bg-gradient-to-br ${color}`}
          />
        </motion.div>
      </div>

      {/* Empty half on desktop for layout */}
      <div className="hidden lg:block lg:w-[calc(50%-2rem)]" />
    </motion.div>
  );
}

export default function Experience({ experience }: ExperienceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-transparent dark:from-slate-900/20 dark:to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Work Experience"
          title="My Professional"
          highlight="Journey"
          description="A timeline of my career growth, key roles, and impact across different organizations."
        />

        {/* Timeline */}
        <div ref={containerRef} className="mt-16 relative">
          {/* Animated vertical line (desktop only) */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-indigo-500 to-purple-500"
            />
          </div>

          <div className="space-y-10 lg:space-y-16">
            {experience.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

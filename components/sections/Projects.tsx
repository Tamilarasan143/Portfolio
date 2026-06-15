"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, GitFork, Star, Users, ChevronRight, Tag } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import type { Project, Socials, PersonalInfo } from "@/types/portfolio";

interface ProjectsProps {
  projects: Project[];
  socials: Socials;
}

const categoryColors: Record<string, string> = {
  Tool: "from-indigo-500 to-blue-500",
  "Full-Stack": "from-purple-500 to-pink-500",
  AI: "from-green-500 to-teal-500",
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const color = categoryColors[project.category] || "from-indigo-500 to-purple-500";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative"
    >
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative h-full rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 hover:border-indigo-300 dark:hover:border-indigo-500/30 transition-all"
      >
        {/* Gradient header area */}
        <div className={`relative h-44 bg-gradient-to-br ${color} overflow-hidden`}>
          {/* Pattern */}
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 text-xs font-bold text-white bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
              {project.category}
            </span>
          </div>

          {/* Project number */}
          <div className="absolute bottom-4 right-4">
            <span className="text-white/20 text-6xl font-black select-none">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          {/* Hover overlay */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center gap-3"
              >
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 bg-white text-slate-900 text-sm font-bold rounded-xl shadow-lg"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </motion.a>
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-sm font-bold rounded-xl shadow-lg"
                >
                  <GitFork className="w-4 h-4" />
                  Code
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-500 transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-slate-800 dark:text-slate-400 leading-relaxed mb-4 line-clamp-2">
            {project.description}
          </p>

          {/* Features */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-1.5">
              {project.features.slice(0, 3).map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-1 text-xs text-slate-700 dark:text-slate-400"
                >
                  <ChevronRight className="w-3 h-3 text-indigo-400" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 mb-4 py-3 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-400">
              <Star className="w-3.5 h-3.5 text-amber-400" />
              {project.stats.stars}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-400">
              <GitFork className="w-3.5 h-3.5 text-indigo-400" />
              {project.stats.forks}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-400">
              <Users className="w-3.5 h-3.5 text-green-400" />
              {project.stats.users} users
            </div>
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400 rounded-lg"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2.5 py-1 text-xs font-medium text-indigo-500 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 rounded-lg">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Bottom gradient glow on hover */}
        <div className={`absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-100 transition-opacity`} />
      </motion.div>
    </motion.div>
  );
}

export default function Projects({ projects, socials }: ProjectsProps) {
  const [filter, setFilter] = useState<string>("All");
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Featured Projects"
          title="Things I've"
          highlight="Built"
          description="A selection of projects I'm proud of — from collaborative tools to AI-powered applications."
        />

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`relative flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                filter === cat
                  ? "text-white"
                  : "text-slate-800 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/30"
              }`}
            >
              {filter === cat && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />
                {cat}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <motion.a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-700 rounded-xl hover:border-indigo-300 dark:hover:border-indigo-500/30 transition-all shadow-sm hover:shadow-lg"
          >
            <GitFork className="w-4 h-4" />
            View All Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

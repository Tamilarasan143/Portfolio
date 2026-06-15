"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, FolderOpen, Code, Users, Download, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import type { PersonalInfo, Stat } from "@/types/portfolio";

interface AboutProps {
  personal: PersonalInfo;
  stats: Stat[];
  expertise:string[];
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  calendar: Calendar,
  folder: FolderOpen,
  code: Code,
  users: Users,
};

function AnimatedCounter({ value, inView }: { value: string; inView: boolean }) {
  const [count, setCount] = useState(0);
  const num = parseInt(value);

  useEffect(() => {
    if (!inView || isNaN(num)) return;
    let start = 0;
    const step = Math.ceil(num / 40);
    const timer = setInterval(() => {
      start += step;
      if (start >= num) {
        setCount(num);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 40);
    return () => clearInterval(timer);
  }, [inView, num]);

  if (isNaN(num)) return <span>{value}</span>;
  return <span>{count}{value.includes("+") ? "+" : ""}</span>;
}


export default function About({ personal, stats , expertise}: AboutProps) {
  const statsRef = useRef<HTMLDivElement>(null);
  const inView = useInView(statsRef, { once: true, margin: "-50px" });

  const statColors = [
    "from-indigo-500 to-indigo-600",
    "from-purple-500 to-purple-600",
    "from-pink-500 to-pink-600",
    "from-cyan-500 to-cyan-600",
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent dark:via-slate-900/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="About Me"
          title="Crafting Digital"
          highlight="Experiences"
          description="Passionate about building performant, accessible web applications that users love."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative rounded-2xl overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 dark:from-indigo-900/30 dark:via-purple-900/20 dark:to-pink-900/10 rounded-2xl flex items-center justify-center">
                <span className="text-[8rem] font-black gradient-text opacity-20 select-none">TE</span>
              </div>

              {/* Overlay card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-4 left-4 right-4 glass rounded-xl p-4 border border-white/30 dark:border-slate-700/50"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-sm">TE</span>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white text-sm">{personal.name}</div>
                    <div className="text-xs text-indigo-500 dark:text-indigo-400">{personal.title}</div>
                  </div>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="ml-auto flex items-center gap-1.5 text-xs text-green-500 font-medium"
                  >
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    Available
                  </motion.div>
                </div>
                <p className="text-xs text-slate-800 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {personal.about}
                </p>
              </motion.div>
            </div>

            {/* Decorative elements */}
            <motion.div
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl"
            />
            <motion.div
              animate={{ rotate: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-pink-500/20 to-orange-500/20 rounded-2xl blur-xl"
            />
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  Building the web, one component at a time
                </h3>
                <p className="text-slate-800 dark:text-slate-400 leading-relaxed">
                  {personal.about}
                </p>
              </div>

              <p className="text-slate-800 dark:text-slate-400 leading-relaxed">
                {personal.aboutLong}
              </p>

              {/* Expertise */}
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-wider">
                  Areas of Expertise
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {expertise.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-2 text-sm text-slate-800 dark:text-slate-400"
                    >
                      <CheckCircle2 className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                      {item}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Download button */}
              <motion.a
                href={personal.resume}
                download
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-shadow"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = iconMap[stat.icon] || Code;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="relative group"
              >
                <div className="relative p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/30 transition-all shadow-sm hover:shadow-lg hover:shadow-indigo-500/10 overflow-hidden text-center">
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${statColors[i]}`} />
                  <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${statColors[i]} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                    <AnimatedCounter value={stat.value} inView={inView} />
                  </div>
                  <div className="text-sm text-slate-700 dark:text-slate-400">{stat.label}</div>
                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/5 group-hover:to-purple-500/5 transition-all rounded-2xl" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

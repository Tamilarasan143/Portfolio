"use client";

import { motion } from "framer-motion";
import { GitFork, Link2, Mail, Code2, ArrowUp, Heart, Briefcase } from "lucide-react";
import type { PersonalInfo, Socials } from "@/types/portfolio";

interface FooterProps {
  personal: PersonalInfo;
  socials: Socials;
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer({ personal, socials }: FooterProps) {
  const socialLinks = [
    { icon: GitFork, href: socials.github, label: "GitHub" },
    { icon: Link2, href: socials.linkedin, label: "LinkedIn" },
    { icon: Briefcase, href: socials.portfolio, label: "Twitter" },
    { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
  ];

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const initials = personal.name.split(" ").map((n) => n[0]).join("");

  return (
    <footer className="relative border-t border-slate-200 dark:border-slate-800">
      {/* Top gradient */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Code2 className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-slate-900 dark:text-white">
                {initials}
                <span className="text-indigo-500">.</span>dev
              </span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-400 leading-relaxed max-w-xs mb-4">
              {personal.title} building modern, performant web experiences with React, Next.js & TypeScript.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 bg-slate-100 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all"
                  aria-label={s.label}
                >
                  <s.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm text-slate-700 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 uppercase tracking-wider">
              Contact
            </h3>
            <div className="space-y-2">
              <a
                href={`mailto:${personal.email}`}
                className="block text-sm text-slate-700 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
              >
                {personal.email}
              </a>
              <a
                href={`tel:${personal.phone}`}
                className="block text-sm text-slate-700 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
              >
                {personal.phone}
              </a>
              <p className="text-sm text-slate-700 dark:text-slate-400">{personal.location}</p>
              <div className="flex items-center gap-1.5 text-sm text-green-500 dark:text-green-400 mt-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                {personal.availability}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors duration-300">
          <p className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
            © {new Date().getFullYear()} {personal.name}. Built with
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
            using Next.js & Tailwind CSS
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 bg-slate-100 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-lg transition-all"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}

"use client";

import {
  Code2,
  Paintbrush,
  FileCode,
  GitBranch,
  Sparkles,
  Atom,
  Box,
  FileJson,
} from "lucide-react";
import { type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface TechItem {
  icon: LucideIcon;
  name: string;
  hoverColor: "primary" | "secondary";
}

const techStack: TechItem[] = [
  { icon: FileCode, name: "HTML5", hoverColor: "primary" },
  { icon: Paintbrush, name: "CSS3 / Tailwind", hoverColor: "primary" },
  { icon: FileJson, name: "JavaScript", hoverColor: "secondary" },
  { icon: Paintbrush, name: "Figma", hoverColor: "primary" },
  { icon: GitBranch, name: "Git", hoverColor: "primary" },
  { icon: Sparkles, name: "Framer Motion", hoverColor: "secondary" },
  { icon: Atom, name: "React", hoverColor: "primary" },
  { icon: Box, name: "Three.js", hoverColor: "secondary" },
];

export function TechStackSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 12 } },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section
      className="section-slide snap-start h-screen px-4 md:px-10 lg:px-20 xl:px-40 relative overflow-hidden bg-white dark:bg-slate-900/40"
      id="tech-stack"
    >
      <div className="w-full max-w-6xl flex flex-col items-center gap-12 text-center py-20 mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={headerVariants}
          className="flex flex-col gap-4"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-text-primary-light dark:text-white">
            Tech Stack
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl">
            Tools of the trade.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full"
        >
          {techStack.map((tech, i) => {
            const Icon = tech.icon;
            const isPrimary = tech.hoverColor === "primary";
            return (
              <motion.div
                variants={itemVariants}
                key={i}
                className={`glass-card border border-white/40 dark:border-primary-brand/20 rounded-xl p-8 flex flex-col items-center justify-center gap-4 ${
                  isPrimary
                    ? "hover:border-primary-brand dark:hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                    : "hover:border-secondary-brand dark:hover:shadow-[0_0_20px_rgba(14,165,233,0.3)]"
                } transition-all duration-300 hover:shadow-md group cursor-pointer`}
              >
                <Icon
                  className={`w-12 h-12 text-slate-500 dark:text-slate-500 ${
                    isPrimary
                      ? "group-hover:text-primary-brand"
                      : "group-hover:text-secondary-brand"
                  } transition-colors`}
                />
                <span className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-text-primary-light dark:group-hover:text-white">
                  {tech.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

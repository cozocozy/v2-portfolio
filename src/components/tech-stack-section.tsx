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
  return (
    <section className="section-slide px-4 md:px-10 lg:px-20 xl:px-40 relative" id="tech-stack">
      <div className="w-full max-w-6xl flex flex-col items-center gap-12 text-center">
        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-text-primary-light dark:text-white">
            Tech Stack
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl">
            Tools of the trade.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
          {techStack.map((tech, i) => {
            const Icon = tech.icon;
            const isPrimary = tech.hoverColor === "primary";
            return (
              <div
                key={i}
                className={`glass-card border border-white/40 dark:border-primary-brand/20 rounded-xl p-8 flex flex-col items-center justify-center gap-4 ${
                  isPrimary
                    ? "hover:border-primary-brand dark:hover:shadow-[0_0_20px_rgba(13,204,242,0.3)]"
                    : "hover:border-secondary-brand dark:hover:shadow-[0_0_20px_rgba(236,72,153,0.3)]"
                } transition-all duration-300 hover:shadow-md group cursor-pointer`}
              >
                <Icon
                  className={`w-12 h-12 text-slate-500 dark:text-slate-500 ${
                    isPrimary ? "group-hover:text-primary-brand" : "group-hover:text-secondary-brand"
                  } transition-colors`}
                />
                <span className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-text-primary-light dark:group-hover:text-white">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

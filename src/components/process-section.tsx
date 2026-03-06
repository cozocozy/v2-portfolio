"use client";

import { PenTool, Code2, Rocket } from "lucide-react";

const steps = [
  {
    icon: PenTool,
    title: "1. Design",
    description:
      "Wireframes, prototyping, and high-fidelity UI design focusing on user experience.",
    color: "primary-brand",
    shadowClass: "neon-glow",
  },
  {
    icon: Code2,
    title: "2. Code",
    description:
      "Translating designs into responsive, accessible, and performant frontend code.",
    color: "secondary-brand",
    shadowClass: "dark:shadow-[0_0_15px_rgba(236,72,153,0.5)]",
  },
  {
    icon: Rocket,
    title: "3. Deploy",
    description:
      "Testing, optimization, and seamless deployment to production environments.",
    color: "primary-brand",
    shadowClass: "neon-glow",
  },
];

export function ProcessSection() {
  return (
    <section
      className="section-slide px-6 md:px-16 lg:px-32 xl:px-56 relative"
      id="process"
    >
      <div className="w-full max-w-5xl flex flex-col gap-10 mx-auto py-10">
        <div className="flex flex-col gap-2 items-center text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold leading-tight text-text-primary-light dark:text-white">
            How I Build Interfaces
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl text-base md:text-lg">
            A streamlined approach from concept to reality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-linear-to-r from-primary-brand/20 via-secondary-brand/50 to-primary-brand/20 -translate-y-1/2 z-0" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            const borderColor =
              step.color === "primary-brand"
                ? "border-primary-brand"
                : "border-secondary-brand";
            const textColor =
              step.color === "primary-brand"
                ? "text-primary-brand"
                : "text-secondary-brand";
            const hoverBg =
              step.color === "primary-brand"
                ? "group-hover:bg-primary-brand/10 dark:group-hover:bg-primary-brand/20"
                : "group-hover:bg-secondary-brand/10 dark:group-hover:bg-secondary-brand/20";
            const dropShadow =
              step.color === "primary-brand"
                ? "drop-shadow-[0_0_4px_rgba(13,204,242,0.4)] dark:drop-shadow-[0_0_8px_rgba(13,204,242,0.8)]"
                : "drop-shadow-[0_0_4px_rgba(236,72,153,0.4)] dark:drop-shadow-[0_0_8px_rgba(236,72,153,0.8)]";

            return (
              <div
                key={i}
                className={`glass-card rounded-2xl p-10 flex flex-col items-center text-center gap-6 relative z-10 group hover:-translate-y-4 transition-transform duration-500 border border-white/40 dark:border-primary-brand/20`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div
                  className={`w-24 h-24 rounded-full bg-white dark:bg-bg-dark border-2 ${borderColor} flex items-center justify-center ${step.shadowClass} ${hoverBg} transition-colors shadow-sm`}
                >
                  <Icon className={`w-9 h-9 ${textColor} ${dropShadow}`} />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-text-primary-light dark:text-slate-100 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-base">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

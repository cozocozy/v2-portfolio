"use client";

import Image from "next/image";
import { PlayCircle } from "lucide-react";

const projects = [
  {
    title: "E-commerce Redesign",
    category: "UI/UX Design • Interactive Prototype",
    hoverColor: "group-hover:text-primary-brand",
    borderHover: "hover:border-primary-brand/50",
    categoryColor: "text-secondary-brand",
    btnBg: "bg-primary-brand/10",
    btnBorder: "border-primary-brand",
    btnText: "text-primary-brand",
    btnHoverBg: "hover:bg-primary-brand",
    btnHoverText: "hover:text-white",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAHi0JWsuerK9paQFLDzYQTUXNaPrhVXRVOIOUO6Cfdv1k0FKqqpH3s_JsZcnPf079MVl0nuv6jlayyUdloRwomcR43aeEpR5sJV2idQUQCdmF6uhI_PfEK3ZqfDizDUoaexg2Ep4482bLb32aTA5XE10NQrMhHv4bw0v2vFikbAc_5enrRydoB22ybQAG4N902eKIHXWG6dtJTfQ1fz39_7dxgmNNXAgR4F-BNsPHePMixiScFjjv0dMC7J9NbK4BrGLWpzSezh0s",
  },
  {
    title: "Fintech Dashboard",
    category: "Web Dev • React & Tailwind",
    hoverColor: "group-hover:text-secondary-brand",
    borderHover: "hover:border-secondary-brand/50",
    categoryColor: "text-primary-brand",
    btnBg: "bg-secondary-brand/10",
    btnBorder: "border-secondary-brand",
    btnText: "text-secondary-brand",
    btnHoverBg: "hover:bg-secondary-brand",
    btnHoverText: "hover:text-white",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDnTwjD2tb3BJ3Etm3v5bo7on0n_Pd-NITFIIlPHF87jAZD5gV9t8aJjMx7-QfRGxpj0hhnuZw56joEBeD28qlwuVnB4pOWBfqv6wd9FzC98Ew3gvDu2pKnBUnkh69dR37umTBt71hn813rb5rJ8IfM4rJRZMpEyId-gasauTY0r_fZrc09A6-Ywfoyi7yXlC54RyzgQgEAV2XNCUgvyXFfoUfid0XIFZD0PZhLyuWQcxNCy5Q-ulVr56M5WG4n8AA-km5SY-i-PvY",
  },
];

export function WorkSection() {
  return (
    <section
      className="section-slide px-6 md:px-16 lg:px-32 xl:px-56 relative"
      id="work"
    >
      <div className="w-full max-w-5xl flex flex-col gap-8 mx-auto py-10">
        <div className="flex flex-col gap-2 items-center text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-white">
            Featured Projects
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg max-w-xl mx-auto">
            A selection of my recent interactive work.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, i) => (
            <div
              key={i}
              className={`glass-card rounded-2xl p-8 group flex flex-col gap-6 cursor-pointer border border-white/40 dark:border-primary-brand/20 ${project.borderHover} transition-all duration-300`}
            >
              <div className="w-full aspect-16/10 rounded-xl overflow-hidden relative border border-slate-200 dark:border-primary-brand/20">
                <Image
                  src={project.image}
                  alt={`${project.title} mockup`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-white/60 dark:from-bg-dark to-transparent opacity-60" />
                <div className="absolute inset-0 bg-white/40 dark:bg-bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center backdrop-blur-sm gap-4">
                  <PlayCircle className="w-12 h-12 text-text-primary-light dark:text-white opacity-80" />
                </div>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <p
                    className={`font-serif text-2xl font-bold leading-normal text-text-primary-light dark:text-slate-100 ${project.hoverColor} transition-colors`}
                  >
                    {project.title}
                  </p>
                  <p
                    className={`${project.categoryColor} text-sm md:text-base font-medium mt-2`}
                  >
                    {project.category}
                  </p>
                </div>
                <button className="magnetic-btn px-5 py-3 bg-sky-500 text-white rounded-lg text-sm font-bold hover:bg-sky-600 transition-all">
                  <span className="text-white">Interactive Demo</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

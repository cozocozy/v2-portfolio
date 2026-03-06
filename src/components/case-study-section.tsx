"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function CaseStudySection() {
  return (
    <section
      className="section-slide px-4 md:px-10 lg:px-20 xl:px-40 relative"
      id="case-study"
    >
      <div className="w-full max-w-7xl glass-card rounded-3xl overflow-hidden flex flex-col lg:flex-row border border-white/40 dark:border-primary-brand/30 relative h-auto md:h-[60vh]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-brand/5 dark:bg-primary-brand/10 rounded-full blur-[80px] -z-10" />

        <div className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center gap-6">
          <span className="text-secondary-brand font-bold tracking-widest uppercase text-sm md:text-base">
            Deep Dive Case Study
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-black text-text-primary-light dark:text-white leading-tight">
            Neonize Design System
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-lg md:text-xl leading-relaxed">
            A comprehensive design system built from the ground up to support a
            suite of cyber-security applications. Featuring a robust component
            library, dark-mode first approach, and extensive documentation.
          </p>
        </div>

        <div className="lg:w-1/2 relative min-h-75 lg:min-h-full overflow-hidden">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHi0JWsuerK9paQFLDzYQTUXNaPrhVXRVOIOUO6Cfdv1k0FKqqpH3s_JsZcnPf079MVl0nuv6jlayyUdloRwomcR43aeEpR5sJV2idQUQCdmF6uhI_PfEK3ZqfDizDUoaexg2Ep4482bLb32aTA5XE10NQrMhHv4bw0v2vFikbAc_5enrRydoB22ybQAG4N902eKIHXWG6dtJTfQ1fz39_7dxgmNNXAgR4F-BNsPHePMixiScFjjv0dMC7J9NbK4BrGLWpzSezh0s"
            alt="Case study preview"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-white/80 dark:from-bg-dark/80 to-transparent lg:block hidden" />
          <div className="absolute inset-0 bg-linear-to-t from-white/80 dark:from-bg-dark/80 to-transparent block lg:hidden" />
        </div>
      </div>
    </section>
  );
}

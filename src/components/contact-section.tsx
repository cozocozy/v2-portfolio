"use client";

import Link from "next/link";
import { Globe, Code2 } from "lucide-react";

export function ContactSection() {
  return (
    <section
      className="section-slide px-6 md:px-16 lg:px-32 xl:px-56 relative pb-20"
      id="contact"
    >
      <div className="flex flex-col items-center justify-center p-10 md:p-16 gap-8 text-center glass-card text-text-primary-light dark:text-slate-100 rounded-[3rem] w-full max-w-3xl mx-auto border border-white/40 dark:border-primary-brand/40 neon-border shadow-md dark:shadow-[0_0_40px_rgba(13,204,242,0.15)] relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-t from-primary-brand/5 dark:from-primary-brand/10 to-transparent pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-secondary-brand/10 dark:bg-secondary-brand/20 rounded-full blur-[80px]" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary-brand/10 dark:bg-primary-brand/20 rounded-full blur-[80px]" />

        <h2 className="font-serif text-2xl md:text-3xl font-bold leading-tight max-w-xl text-text-primary-light dark:text-white relative z-10">
          Let&apos;s Build Something Amazing.
        </h2>
        <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 max-w-lg relative z-10 mx-auto">
          I&apos;m currently available for freelance projects and open to
          full-time opportunities.
        </p>

        <div className="mt-8 relative z-10">
          <Link
            href="mailto:hello@example.com"
            className="magnetic-btn inline-block font-sans text-3xl md:text-5xl font-bold text-text-primary-light dark:text-white hover:text-primary-brand transition-colors border-b-4 border-secondary-brand hover:border-primary-brand pb-2 drop-shadow-sm dark:drop-shadow-[0_0_15px_rgba(236,72,153,0.6)]"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-brand to-secondary-brand">
              hello@example.com
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

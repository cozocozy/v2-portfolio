"use client";

import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section
      className="section-slide px-6 md:px-16 lg:px-32 xl:px-56 relative"
      id="hero"
    >
      <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-8 lg:gap-12 w-full max-w-5xl mx-auto py-10">
        <div className="flex flex-col gap-6 flex-1 relative z-10 items-center text-center">
          <div className="flex flex-col gap-4 w-full max-w-2xl">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-black leading-tight tracking-[-0.02em] text-text-primary-light dark:text-slate-100">
              Halo, saya Septian. Saya merancang pengalaman digital yang indah.
            </h1>
            <h2 className="text-base md:text-lg font-normal leading-relaxed text-slate-700 dark:text-slate-300 max-w-xl mx-auto glass-card p-4 rounded-xl border border-white/40 dark:border-primary-brand/20">
              UI/UX Designer &amp; Web Developer crafting beautiful and
              functional digital experiences that connect with users.
            </h2>
          </div>
          <div className="flex gap-4 mt-6 justify-center">
            <Link
              href="#work"
              className="magnetic-btn flex min-w-35 cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-8 bg-sky-500 text-white text-base font-bold leading-normal hover:bg-sky-600 transition-all shadow-lg"
            >
              <span className="truncate text-white">View Projects</span>
            </Link>
          </div>
        </div>

        <div className="flex-1 w-full max-w-xs md:max-w-sm lg:max-w-md relative mx-auto">
          <div className="absolute inset-0 bg-linear-to-tr from-primary-brand/20 to-secondary-brand/20 dark:from-primary-brand/30 dark:to-secondary-brand/30 rounded-2xl blur-xl animate-pulse" />
          <div className="relative w-full aspect-square rounded-2xl shadow-xl dark:shadow-2xl neon-glow border border-white/40 dark:border-primary-brand/40 glass-card overflow-hidden">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqczTdq1809j5axgW7vO7zqRsIOHvSENiZc8QO3uwOpFL41BXrL9dOHNLoi7Ft9TQIpsOtiE7gReCBqhg-j5ZjnrrAitND_pVCOISTROcELn_UYcDUbmCnh98LeyaAuABvGmsm2Nf9B_Py03Tcb2G5LJMf9xERDcP71QVfQMkZ5wr3Ev-xmtyEgIVC5shvKg60S-A8GDEfkh4BLRfV7lLZ9qzRxxJ9xXhNhuBlibtVo0ALTiLWdKKuiop7C9T7-NudMNdINW7Sar0"
              alt="Abstract 3D digital art element"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

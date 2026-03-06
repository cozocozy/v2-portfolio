"use client";

import Image from "next/image";
import Link from "next/link";

export function AboutSection() {
  return (
    <section
      className="section-slide px-6 md:px-16 lg:px-32 xl:px-56 relative"
      id="about"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center w-full max-w-5xl mx-auto py-10">
        <div className="relative w-full max-w-xs md:max-w-sm lg:max-w-md aspect-square md:aspect-auto rounded-2xl overflow-hidden glass-card border border-white/40 dark:border-primary-brand/40 shadow-sm dark:shadow-[0_0_15px_rgba(13,204,242,0.3)] transition-all duration-500 hover:shadow-md dark:hover:shadow-[0_0_25px_rgba(236,72,153,0.5)] flex mx-auto">
          <div className="absolute inset-0 bg-linear-to-br from-primary-brand/10 to-secondary-brand/10 dark:from-primary-brand/20 dark:to-secondary-brand/20 z-0" />
          <div className="w-full h-full relative z-10">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBr8n5R-wRGwANc27CwbUT1ua9v54vnvhS8lHEYzoAKYx-2brGM2z_cF5_RhsZEYSQ4eDOfgbQTUpwTPIhQ62PrjkVcl3oGd_B5JuQr43d04yYPHeqm1FtV2Mr7vWhhL3tmkD8t0p4WZGAfEctrlki7YD4K92H9RH5EYzriXjkvIgs9NXfAL7qtvsi9b_fC7GClyDjISJXi-AuYl_p06CuZ6u3Yy947yyDGqOHR9eHC20iB-ll7ZlECquQHYaFWYAlg43fCI22FwQY"
              alt="Professional headshot of designer"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center gap-4 z-10 glass-card p-6 md:p-8 rounded-2xl border-l-4 border-l-secondary-brand h-full border border-white/40 dark:border-primary-brand/20 items-center text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold leading-tight text-text-primary-light dark:text-white">
            About Me
          </h2>
          <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
            I am a passionate designer and developer with over 5 years of
            experience creating digital products. I believe in the power of
            design to solve problems and improve lives. My approach combines
            aesthetic sensibilities with technical expertise to deliver
            comprehensive solutions.
          </p>
          <div>
            <Link
              href="#process"
              className="magnetic-btn mt-4 inline-flex min-w-30 cursor-pointer items-center justify-center rounded-lg h-10 px-6 bg-sky-500 text-white text-sm font-bold hover:bg-sky-600 transition-all shadow-sm"
            >
              <span className="text-white">Read More</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

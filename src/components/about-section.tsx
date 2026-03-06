"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <section
      className="section-slide snap-start h-screen px-6 md:px-16 lg:px-32 xl:px-56 relative overflow-hidden bg-white dark:bg-slate-900/40"
      id="about"
    >
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center w-full max-w-5xl mx-auto py-10 h-full"
      >
        <motion.div variants={itemVariants} className="relative w-full max-w-xs md:max-w-sm lg:max-w-md aspect-square md:aspect-auto rounded-2xl overflow-hidden glass-card border border-white/40 dark:border-primary-brand/40 shadow-sm dark:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-500 hover:shadow-md dark:hover:shadow-[0_0_25px_rgba(14,165,233,0.5)] flex mx-auto h-[40vh] md:h-[60vh]">
          <div className="absolute inset-0 bg-linear-to-br from-primary-brand/10 to-secondary-brand/10 dark:from-primary-brand/20 dark:to-secondary-brand/20 z-0" />
          <div className="w-full h-full relative z-10">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBr8n5R-wRGwANc27CwbUT1ua9v54vnvhS8lHEYzoAKYx-2brGM2z_cF5_RhsZEYSQ4eDOfgbQTUpwTPIhQ62PrjkVcl3oGd_B5JuQr43d04yYPHeqm1FtV2Mr7vWhhL3tmkD8t0p4WZGAfEctrlki7YD4K92H9RH5EYzriXjkvIgs9NXfAL7qtvsi9b_fC7GClyDjISJXi-AuYl_p06CuZ6u3Yy947yyDGqOHR9eHC20iB-ll7ZlECquQHYaFWYAlg43fCI22FwQY"
              alt="Professional headshot of designer"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col justify-center gap-4 z-10 glass-card p-6 md:p-8 rounded-2xl border-l-4 border-l-secondary-brand h-[40vh] md:h-[60vh] border border-white/40 dark:border-primary-brand/20 items-center text-center">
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
              className="magnetic-btn mt-4 inline-flex min-w-30 cursor-pointer items-center justify-center rounded-full h-11 px-7 bg-linear-to-r from-sky-400 to-blue-600 text-white text-sm font-semibold hover:from-sky-500 hover:to-blue-700 transition-all shadow-md dark:shadow-[0_0_15px_rgba(59,130,246,0.2)]"
            >
              <span className="text-white">Read More</span>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

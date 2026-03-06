"use client";

import Image from "next/image";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";
import { motion } from "framer-motion";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

const projects = [
  {
    title: "E-commerce Redesign",
    category: "UI/UX Design",
    description: "A complete overhaul of an e-commerce platform focusing on conversion rate optimization and mobile-first experience.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAHi0JWsuerK9paQFLDzYQTUXNaPrhVXRVOIOUO6Cfdv1k0FKqqpH3s_JsZcnPf079MVl0nuv6jlayyUdloRwomcR43aeEpR5sJV2idQUQCdmF6uhI_PfEK3ZqfDizDUoaexg2Ep4482bLb32aTA5XE10NQrMhHv4bw0v2vFikbAc_5enrRydoB22ybQAG4N902eKIHXWG6dtJTfQ1fz39_7dxgmNNXAgR4F-BNsPHePMixiScFjjv0dMC7J9NbK4BrGLWpzSezh0s",
  },
  {
    title: "Fintech Dashboard",
    category: "Web Development",
    description: "Responsive React dashboard tailored for financial analysts with real-time data visualization.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDnTwjD2tb3BJ3Etm3v5bo7on0n_Pd-NITFIIlPHF87jAZD5gV9t8aJjMx7-QfRGxpj0hhnuZw56joEBeD28qlwuVnB4pOWBfqv6wd9FzC98Ew3gvDu2pKnBUnkh69dR37umTBt71hn813rb5rJ8IfM4rJRZMpEyId-gasauTY0r_fZrc09A6-Ywfoyi7yXlC54RyzgQgEAV2XNCUgvyXFfoUfid0XIFZD0PZhLyuWQcxNCy5Q-ulVr56M5WG4n8AA-km5SY-i-PvY",
  },
  {
    title: "Healthcare App Concept",
    category: "Mobile App Design",
    description: "Telemedicine platform designed to connect patients with specialists seamlessly and securely.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBqczTdq1809j5axgW7vO7zqRsIOHvSENiZc8QO3uwOpFL41BXrL9dOHNLoi7Ft9TQIpsOtiE7gReCBqhg-j5ZjnrrAitND_pVCOISTROcELn_UYcDUbmCnh98LeyaAuABvGmsm2Nf9B_Py03Tcb2G5LJMf9xERDcP71QVfQMkZ5wr3Ev-xmtyEgIVC5shvKg60S-A8GDEfkh4BLRfV7lLZ9qzRxxJ9xXhNhuBlibtVo0ALTiLWdKKuiop7C9T7-NudMNdINW7Sar0", // Using hero image as placeholder
  }
];

export function WorkSection() {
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
      className="section-slide snap-start h-screen px-4 md:px-16 lg:px-20 xl:px-40 relative overflow-hidden bg-white dark:bg-slate-900/40 group/section"
      id="work"
    >
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="w-full max-w-7xl flex flex-col gap-8 mx-auto py-10 h-full justify-center"
      >
        <motion.div variants={itemVariants} className="flex flex-col gap-2 items-center text-center">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-white mb-2">
            Featured Projects
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg max-w-xl mx-auto">
            Swipe through a selection of my recent interactive work.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="relative w-full overflow-visible mt-4">
          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            coverflowEffect={{
              rotate: 30,
              stretch: 0,
              depth: 150,
              modifier: 1,
              slideShadows: true,
            }}
            pagination={{ 
              clickable: true,
              el: '.swiper-custom-pagination',
              bulletClass: 'swiper-custom-bullet',
              bulletActiveClass: 'swiper-custom-bullet-active',
            }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            modules={[EffectCoverflow, Pagination, Navigation]}
            className="w-full py-10 !overflow-visible"
          >
            {projects.map((project, i) => (
              <SwiperSlide key={i} className="max-w-[320px] md:max-w-[500px] lg:max-w-[700px] w-full group/slide transition-all duration-300">
                <div className="w-full aspect-[4/3] lg:aspect-video rounded-3xl overflow-hidden relative border border-white/40 dark:border-white/10 glass-card shadow-xl dark:shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                  
                  {/* High Quality Mockup Image */}
                  <Image
                    src={project.image}
                    alt={`${project.title} mockup`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover/slide:scale-105"
                  />
                  
                  {/* Floating Category Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-4 py-2 rounded-full bg-white/30 dark:bg-black/40 backdrop-blur-md border border-white/40 dark:border-white/20 text-slate-900 dark:text-white text-xs md:text-sm font-semibold shadow-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Gradient to make text readable */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                  {/* Glassmorphism Text Overlay at Bottom */}
                  <div className="absolute bottom-0 inset-x-0 p-6 md:p-8 bg-white/10 dark:bg-slate-900/40 backdrop-blur-md border-t border-white/20 dark:border-white/10 translate-y-2 md:translate-y-8 group-hover/slide:translate-y-0 transition-transform duration-500">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                      <div className="flex flex-col gap-2">
                        <h3 className="font-serif text-2xl md:text-3xl font-bold text-white drop-shadow-md">
                          {project.title}
                        </h3>
                        <p className="text-slate-200 text-sm md:text-base line-clamp-2 md:line-clamp-none opacity-0 group-hover/slide:opacity-100 transition-opacity duration-500 delay-100 max-w-md">
                          {project.description}
                        </p>
                      </div>
                      <button className="magnetic-btn w-12 h-12 shrink-0 rounded-full bg-sky-500 hover:bg-sky-400 text-white flex items-center justify-center shadow-[0_0_15px_rgba(14,165,233,0.5)] opacity-0 group-hover/slide:opacity-100 transition-opacity duration-500 delay-200">
                        <ExternalLink className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Arrows (Visible on hover) */}
          <button className="swiper-button-prev-custom absolute left-2 md:-left-6 lg:-left-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/40 dark:bg-black/40 backdrop-blur-lg border border-white/60 dark:border-white/20 text-slate-800 dark:text-white opacity-0 group-hover/section:opacity-100 transition-all duration-300 hover:scale-110 hover:bg-white/60 dark:hover:bg-black/60 shadow-lg cursor-pointer disabled:opacity-0 disabled:cursor-not-allowed">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button className="swiper-button-next-custom absolute right-2 md:-right-6 lg:-right-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/40 dark:bg-black/40 backdrop-blur-lg border border-white/60 dark:border-white/20 text-slate-800 dark:text-white opacity-0 group-hover/section:opacity-100 transition-all duration-300 hover:scale-110 hover:bg-white/60 dark:hover:bg-black/60 shadow-lg cursor-pointer disabled:opacity-0 disabled:cursor-not-allowed">
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Custom Pagination Container */}
          <div className="swiper-custom-pagination flex justify-center gap-2 mt-8 md:mt-12 z-20 relative" />
        </motion.div>
      </motion.div>
    </section>
  );
}

"use client";

import Link from "next/link";
import {Globe, Code2} from "lucide-react";
import {motion} from "framer-motion";

export function ContactSection() {
    const containerVariants = {
        hidden: {opacity: 0},
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: {opacity: 0, y: 30},
        visible: {opacity: 1, y: 0, transition: {duration: 0.8, ease: "easeOut" as const}},
    };

    return (
        <section
            className="section-slide snap-start h-screen px-6 md:px-16 lg:px-32 xl:px-56 relative pb-20 overflow-hidden"
            id="contact"
        >
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{once: true, amount: 0.3}}
                className="flex flex-col items-center justify-center p-10 md:p-16 gap-8 text-center glass-card text-text-primary-light dark:text-slate-100 rounded-[3rem] w-full max-w-3xl mx-auto border border-white/40 dark:border-primary-brand/40 neon-border shadow-md dark:shadow-[0_0_40px_rgba(59,130,246,0.15)] relative overflow-hidden mt-10 md:mt-20"
            >
                <div className="absolute inset-0 bg-linear-to-t from-primary-brand/5 dark:from-primary-brand/10 to-transparent pointer-events-none"/>
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-secondary-brand/10 dark:bg-secondary-brand/20 rounded-full blur-[80px]"/>
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary-brand/10 dark:bg-primary-brand/20 rounded-full blur-[80px]"/>

                <motion.h2 variants={itemVariants} className="font-serif text-2xl md:text-3xl font-bold leading-tight max-w-xl text-text-primary-light dark:text-white relative z-10">
                    Let&apos;s Build Something Amazing.
                </motion.h2>
                <motion.p variants={itemVariants} className="text-base md:text-lg text-slate-700 dark:text-slate-300 max-w-lg relative z-10 mx-auto">
                    I&apos;m currently available for freelance projects and open to
                    full-time opportunities.
                </motion.p>

                <motion.div variants={itemVariants} className="mt-8 relative z-10">
                    <Link
                        href="mailto:hello@example.com"
                        className="magnetic-btn inline-block font-serif tracking-tight text-3xl md:text-5xl font-bold hover:opacity-80 transition-opacity border-b-4 border-blue-500 pb-2 drop-shadow-sm"
                    >
            <span className="bg-clip-text text-transparent bg-linear-to-r from-sky-400 to-blue-600">
              hello@example.com
            </span>
                    </Link>
                </motion.div>
            </motion.div>
        </section>
    );
}

"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

// Section colors for the glowing shadow
const sectionColors: Record<string, string> = {
  hero: "rgba(59, 130, 246, 0.4)", // blue
  about: "rgba(139, 92, 246, 0.4)", // violet
  process: "rgba(16, 185, 129, 0.4)", // emerald
  work: "rgba(245, 158, 11, 0.4)", // amber
  casestudy: "rgba(236, 72, 153, 0.4)", // pink
  techstack: "rgba(6, 182, 212, 0.4)", // cyan
  contact: "rgba(244, 63, 94, 0.4)", // rose
  default: "rgba(59, 130, 246, 0.2)", // subtle blue
};

export function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("default");
  
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    
    // Update scrolled state for styling
    if (latest > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }

    // Smart Hide Logic
    if (latest > 150 && latest > previous) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    setMounted(true);
    
    // Setup Intersection Observer to detect active section
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the visible entry with the highest intersection ratio
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length > 0) {
          // Sort by intersection ratio (how much of it is visible)
          visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          const activeId = visibleEntries[0].target.id;
          if (activeId) {
            setActiveSection(activeId);
          }
        } else if (window.scrollY < 100) {
          setActiveSection("hero");
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -40% 0px", // Middle of the screen is the trigger area
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    // Observe all main sections. Add more IDs if they exist.
    const sectionIds = ["hero", "about", "process", "work", "casestudy", "techstack", "contact"];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  const navItems = ["About", "Process", "Work", "Contact"];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  // Determine styles for the floating pill
  const glowColor = sectionColors[activeSection] || sectionColors.default;
  const isDark = mounted && theme === "dark";
  
  // Scrolled vs Unscrolled Backgrounds
  const bgUnscrolled = isDark ? "rgba(15, 23, 42, 0.1)" : "rgba(255, 255, 255, 0.1)"; // Almost transparent
  const bgScrolled = isDark ? "rgba(15, 23, 42, 0.6)" : "rgba(255, 255, 255, 0.7)"; // More opaque
  
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none px-4 pt-6">
      <motion.header 
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: -100, opacity: 0 },
        }}
        animate={hidden && !isMobileMenuOpen ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{
          boxShadow: scrolled || isMobileMenuOpen ? `0 10px 40px -10px ${glowColor}` : "0 0px 0px 0px rgba(0,0,0,0)",
        }}
        className="pointer-events-auto rounded-full border border-white/20 dark:border-white/10 backdrop-blur-2xl overflow-hidden"
      >
        <motion.div 
          animate={{
            width: scrolled ? "850px" : "1100px",
            maxWidth: "100%",
            backgroundColor: scrolled || isMobileMenuOpen ? bgScrolled : bgUnscrolled,
            transition: { duration: 0.4, ease: "easeInOut" }
          }}
          className="flex items-center justify-between px-6 md:px-8 py-3 w-[95vw] md:w-auto mx-auto"
        >
          {/* Left: Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 text-text-primary-light dark:text-slate-100 flex-shrink-0 relative z-50"
          >
            <div className={`text-primary-brand transition-all duration-300 ${scrolled ? 'size-5' : 'size-6'}`}>
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"
                  fill="url(#header-gradient)"
                />
                <defs>
                  <linearGradient id="header-gradient" x1="0%" x2="100%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h2 className={`font-serif font-bold leading-tight tracking-[-0.015em] bg-clip-text text-transparent bg-linear-to-r from-primary-brand to-secondary-brand transition-all duration-300 ${scrolled ? 'text-lg' : 'text-xl'}`}>
              Logo
            </h2>
          </motion.div>

          {/* Center: Navigation (desktop only) */}
          <motion.nav 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="hidden md:flex flex-1 justify-center relative translate-x-4" // slight offset to balance toggle button
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <motion.div 
              animate={{ gap: scrolled ? "3rem" : "4rem", transition: { duration: 0.4 } }}
              className="flex items-center"
            >
              {navItems.map((item, index) => (
                <motion.div key={item} variants={itemVariants} className="relative flex flex-col items-center">
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className={`py-1.5 text-sm font-medium leading-normal transition-colors z-10 
                      ${activeSection === item.toLowerCase() 
                        ? 'text-primary-brand dark:text-primary-brand' 
                        : 'text-slate-800 dark:text-slate-200 hover:text-primary-brand dark:hover:text-primary-brand'}`}
                    onMouseEnter={() => setHoveredIndex(index)}
                  >
                    {item}
                  </Link>
                  {/* Sliding underline matching text width exactly */}
                  {hoveredIndex === index && (
                    <motion.div
                      layoutId="pill-navbar-underline"
                      className="absolute -bottom-1 w-full h-[2px] bg-primary-brand rounded-full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </motion.nav>

          {/* Right: Toggle and Mobile Menu Button */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex gap-2 items-center flex-shrink-0 relative z-50 ml-auto md:ml-0"
          >
            {mounted && (
              <button
                className="w-9 h-9 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary-brand dark:hover:text-primary-brand hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-all cursor-pointer"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}
            
            {/* Hamburger Button (Mobile Only) */}
            <button 
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary-brand dark:hover:text-primary-brand transition-all cursor-pointer"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </motion.div>
        </motion.div>
      </motion.header>

      {/* Full-screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-3xl flex flex-col items-center justify-center overscroll-none md:hidden pointer-events-auto"
          >
            <nav className="flex flex-col items-center gap-8">
              {navItems.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <Link
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-3xl font-serif font-bold transition-colors
                      ${activeSection === item.toLowerCase() 
                        ? 'text-primary-brand dark:text-primary-brand' 
                        : 'text-slate-800 dark:text-white hover:text-primary-brand dark:hover:text-primary-brand'}`}
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-10 w-full text-center"
            >
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Let's create something amazing.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

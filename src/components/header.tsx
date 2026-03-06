"use client";

import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";

export function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 w-full z-50 border-b border-solid border-slate-200 dark:border-primary-brand/30 bg-transparent backdrop-blur-xl px-6 md:px-10 lg:px-20 xl:px-40 py-4 neon-border transition-all duration-300 flex items-center">
      {/* Left: Logo */}
      <div className="flex items-center gap-4 text-text-primary-light dark:text-slate-100">
        <div className="size-6 text-primary-brand">
          <svg
            fill="none"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"
              fill="url(#gradient)"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" x2="100%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#0dccf2" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <h2 className="text-xl font-serif font-bold leading-tight tracking-[-0.015em] bg-clip-text text-transparent bg-linear-to-r from-primary-brand to-secondary-brand">
          Logo
        </h2>
      </div>

      {/* Center: Navigation (desktop only) */}
      <nav className="hidden md:flex flex-1 justify-center gap-8">
        {["About", "Process", "Work", "Contact"].map((item) => (
          <Link
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium leading-normal hover:text-primary-brand transition-colors hover:drop-shadow-[0_0_8px_rgba(13,204,242,0.4)] dark:hover:drop-shadow-[0_0_8px_rgba(13,204,242,0.8)]"
          >
            {item}
          </Link>
        ))}
      </nav>

      {/* Right: Toggle and Contact (always top-right) */}
      <div className="flex gap-2 items-center ml-auto">
        {mounted && (
          <button
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary-brand dark:hover:text-primary-brand transition-colors cursor-pointer"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        )}
      </div>
    </header>
  );
}

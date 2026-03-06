"use client";

import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-10 right-10 z-100 w-14 h-14 rounded-full glass-card flex items-center justify-center text-blue-500 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-linear-to-r hover:from-sky-400 hover:to-blue-600 hover:text-white transition-all duration-300 animate-bounce cursor-pointer"
    >
      <ArrowUp className="w-6 h-6" />
    </button>
  );
}

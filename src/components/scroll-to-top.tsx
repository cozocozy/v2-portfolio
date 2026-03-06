"use client";

import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const handleClick = () => {
    const mainEl = document.getElementById("main-scroll");
    if (mainEl) {
      mainEl.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-10 right-10 z-100 w-14 h-14 rounded-full glass-card flex items-center justify-center text-primary-brand border border-primary-brand/30 shadow-[0_0_15px_rgba(13,204,242,0.3)] hover:bg-primary-brand hover:text-white transition-all duration-300 animate-bounce cursor-pointer"
    >
      <ArrowUp className="w-6 h-6" />
    </button>
  );
}

import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ProcessSection } from "@/components/process-section";
import { WorkSection } from "@/components/work-section";
import { CaseStudySection } from "@/components/case-study-section";
import { TechStackSection } from "@/components/tech-stack-section";
import { ContactSection } from "@/components/contact-section";
import { ScrollToTop } from "@/components/scroll-to-top";

export default function Home() {
  return (
    <>
      {/* Animated gradient background */}
      <div className="fixed inset-0 z-[-1] bg-linear-to-br from-blue-50 via-bg-light to-sky-100 dark:from-slate-900 dark:via-bg-dark dark:to-blue-950 animate-gradient-xy transition-colors duration-300" />

      {/* Decorative blurs */}
      <div className="fixed top-20 left-10 w-64 h-64 bg-secondary-brand/10 dark:bg-secondary-brand/20 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-primary-brand/10 dark:bg-primary-brand/20 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <Header />

      <main
        id="main-scroll"
        className="relative w-full"
      >
        <HeroSection />
        <AboutSection />
        <ProcessSection />
        <WorkSection />
        <CaseStudySection />
        <TechStackSection />
        <ContactSection />
      </main>

      <ScrollToTop />
    </>
  );
}

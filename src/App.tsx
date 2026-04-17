import { useEffect } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Problem } from "./components/Problem";
import { Strategy } from "./components/Strategy";
import { TechPillars } from "./components/TechPillars";
import { Roadmap } from "./components/Roadmap";
import { Financial } from "./components/Financial";
import { Financing } from "./components/Financing";
import { Impact } from "./components/Impact";
import { Risks } from "./components/Risks";
import { Benchmark } from "./components/Benchmark";
import { Conclusion } from "./components/Conclusion";
import { Footer } from "./components/Footer";
import { useReveal } from "./hooks/useReveal";

function useSmoothScroll() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const a = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);
}

export default function App() {
  useReveal();
  useSmoothScroll();

  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <Problem />
      <div className="skew-line" />
      <Strategy />
      <div className="skew-line" />
      <TechPillars />
      <div className="skew-line" />
      <Roadmap />
      <div className="skew-line" />
      <Financial />
      <div className="skew-line" />
      <Financing />
      <div className="skew-line" />
      <Impact />
      <div className="skew-line" />
      <Risks />
      <div className="skew-line" />
      <Benchmark />
      <Conclusion />
      <Footer />
    </>
  );
}

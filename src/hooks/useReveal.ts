import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const revealables = document.querySelectorAll(".reveal, .stagger");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0.1 }
    );
    revealables.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

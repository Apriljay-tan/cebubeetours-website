import { useEffect } from "react";

const UseWowAnimation = () => {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".wow");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.animationDelay = el.dataset.wowDelay ?? "0s";
            el.style.animationDuration = el.dataset.wowDuration ?? "0.8s";
            el.classList.add("animated");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
};

export default UseWowAnimation;

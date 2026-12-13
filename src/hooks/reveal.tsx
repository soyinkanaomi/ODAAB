import { useLayoutEffect } from "react";

export function useReveal() {
  useLayoutEffect(() => {
    const targets = new Set<HTMLElement>();

    // 1. Elements that should reveal individually
    document
      .querySelectorAll<HTMLElement>("[data-reveal-item]")
      .forEach((element) => {
        element.style.setProperty("--reveal-delay", "0ms");
        targets.add(element);
      });

    // 2. Children that should reveal one after another
    document
      .querySelectorAll<HTMLElement>("[data-reveal-stagger]")
      .forEach((group) => {
        const children = Array.from(group.children).filter(
          (child): child is HTMLElement => child instanceof HTMLElement,
        );

        children.forEach((child, index) => {
          child.style.setProperty(
            "--reveal-delay",
            `${Math.min(index, 5) * 100}ms`,
          );

          targets.add(child);
        });
      });

    // 3. Special OurStory panel
    document
      .querySelectorAll<HTMLElement>("[data-story-reveal]")
      .forEach((element) => {
        element.style.setProperty("--reveal-delay", "0ms");
        targets.add(element);
      });

    // Watch elements and reveal them when they enter the screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px",
      },
    );

    targets.forEach((element) => {
      element.setAttribute("data-reveal", "");
      observer.observe(element);
    });

    // Clean up when the component using this hook unmounts
    return () => {
      observer.disconnect();

      targets.forEach((element) => {
        element.removeAttribute("data-reveal");
        element.classList.remove("is-visible");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, []);
}

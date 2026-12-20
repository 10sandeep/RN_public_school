"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll-reveal animations for the home page. Renders nothing; it finds
 * sections already in the DOM, so the server-rendered markup stays unchanged
 * and remains fully visible without JavaScript or with reduced motion.
 */
export function ScrollAnimations() {
  useEffect(() => {
    // A refresh always starts at the hero: stop the browser restoring the old
    // scroll position and drop any #section from the address.
    history.scrollRestoration = "manual";
    if (location.hash) {
      history.replaceState(null, "", location.pathname + location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Hero: photos drift slower than the page, the headline bar rises in.
      const hero = document.querySelector<HTMLElement>("main section");
      const carousel = hero?.querySelector<HTMLElement>(
        "[aria-roledescription='carousel'] > div",
      );
      if (hero && carousel) {
        gsap.to(carousel, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.from(hero.querySelector("h1")?.parentElement ?? [], {
          y: 40,
          opacity: 0,
          duration: 0.9,
          delay: 0.2,
          ease: "power3.out",
        });
      }

      // Headings slide in from the left as they scroll into view.
      gsap.utils.toArray<HTMLElement>("main section[id] h2").forEach((h2) => {
        gsap.from(h2, {
          x: -30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: h2, start: "top 88%", once: true },
        });
      });

      // Cards inside grids and lists stagger in when the list is reached.
      gsap.utils
        .toArray<HTMLElement>("main section[id] ul:not([aria-label])")
        .forEach((list) => {
          gsap.from(list.children, {
            y: 36,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            stagger: 0.08,
            scrollTrigger: { trigger: list, start: "top 85%", once: true },
          });
        });

      // Each content section: its top-level blocks rise in one after another.
      gsap.utils.toArray<HTMLElement>("main section[id]").forEach((section) => {
        const blocks = section.querySelector(":scope > div")?.children;
        if (!blocks?.length) return;
        gsap.from(blocks, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: section, start: "top 80%", once: true },
        });
      });

      // Stats cards pop in with a short stagger.
      gsap.from("section[aria-label='School in numbers'] li", {
        y: 30,
        scale: 0.94,
        opacity: 0,
        duration: 0.7,
        ease: "back.out(1.4)",
        stagger: 0.1,
        scrollTrigger: {
          trigger: "section[aria-label='School in numbers']",
          start: "top 85%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return null;
}

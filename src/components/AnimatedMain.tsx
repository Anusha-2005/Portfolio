"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type ReactNode } from "react";

const entrance = { duration: 0.58, ease: "power3.out" };
const stagger = 0.075;

export default function AnimatedMain({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = main.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = gsap.timeline({ defaults: entrance });
      hero.from(".hero-name-line", { yPercent: 75, opacity: 0, stagger, clearProps: "transform,opacity" })
        .from("[data-hero-copy] > *", {
          y: 14, opacity: 0.15, stagger, clearProps: "transform,opacity",
        }, 0.12);

      for (const section of root.querySelectorAll("section:not(#home)")) {
        const heading = section.querySelector("h2");
        if (!heading) continue;
        const content = section.querySelector("h2 + p, dl, article, form, ul");
        const timeline = gsap.timeline({
          defaults: { ...entrance, immediateRender: false, clearProps: "transform,opacity" },
          scrollTrigger: { trigger: heading, start: "clamp(top 94%)", once: true },
        });
        timeline.from(heading, { y: 24, opacity: 0.12 });
        if (content && !content.contains(heading)) {
          timeline.from(content, { y: 12, opacity: 0.58 }, stagger);
        }
      }

      gsap.fromTo(".reading-progress", { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true },
      });

      // Native disclosures change both section positions and total scroll distance.
      let frame = 0;
      const resize = new ResizeObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      resize.observe(root);
      return () => {
        resize.disconnect();
        cancelAnimationFrame(frame);
      };
    });

    media.add("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      for (const preview of root.querySelectorAll(".project-preview")) {
        const image = preview.querySelector("img");
        if (!image) continue;
        gsap.fromTo(image, { scale: 1.065, yPercent: -1.4 }, {
          scale: 1.035, yPercent: 1.4, ease: "none",
          scrollTrigger: { trigger: preview, start: "top bottom", end: "bottom top", scrub: true },
        });
      }
    });

    return () => media.revert();
  }, []);

  return <main ref={main} id="main" className="flex-grow">{children}</main>;
}

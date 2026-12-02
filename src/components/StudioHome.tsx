"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CinemaChrome from "./CinemaChrome";
import { ActNumber, useSmoothScroll } from "./SmoothScrollProvider";
import ActOneHero from "./acts/ActOneHero";
import ActTwoEngine from "./acts/ActTwoEngine";
import ActThreeScreening from "./acts/ActThreeScreening";
import ActFourArchive from "./acts/ActFourArchive";
import ActFiveCommission, {
  CommissionService,
} from "./acts/ActFiveCommission";

gsap.registerPlugin(ScrollTrigger);

export default function StudioHome() {
  const mainRef = useRef<HTMLDivElement>(null);
  const { setActiveAct, scrollTo } = useSmoothScroll();
  const [selectedService, setSelectedService] =
    useState<CommissionService>("$500 AI Ad Sprint");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const acts: { selector: string; act: ActNumber }[] = [
        { selector: "#act-1", act: 1 },
        { selector: "#act-2", act: 2 },
        { selector: "#act-3", act: 3 },
        { selector: "#act-4", act: 4 },
        { selector: "#act-5", act: 5 },
      ];

      acts.forEach(({ selector, act }) => {
        const el = document.querySelector(selector);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveAct(act),
          onEnterBack: () => setActiveAct(act),
        });
      });

      window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    }, root);

    return () => {
      ctx.revert();
    };
  }, [setActiveAct]);

  const handleSelectSprint = useCallback(() => {
    setSelectedService("$500 AI Ad Sprint");
  }, []);

  const handleRequestSpecDemo = useCallback(
    (reelTitle: string) => {
      setSelectedService("Free 15s Spec Ad Demo");
      setNotes(`Inspired by: ${reelTitle}. Product URL: `);
      scrollTo("#commission", { offset: -20 });
    },
    [scrollTo]
  );

  return (
    <div ref={mainRef} className="relative min-h-screen bg-[var(--bg-void)]">
      <CinemaChrome onSelectSprint={handleSelectSprint} />

      <main id="main-content" className="relative z-10">
        <ActOneHero onSelectSprint={handleSelectSprint} />
        <ActTwoEngine />
        <ActThreeScreening onRequestSpecDemo={handleRequestSpecDemo} />
        <ActFourArchive />
        <ActFiveCommission
          selectedService={selectedService}
          onChangeService={setSelectedService}
          notes={notes}
          onChangeNotes={setNotes}
        />
      </main>
    </div>
  );
}

"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  { name: "Detect", text: "Forward a video, voice note or link. Face, voice, words, link and app are checked in 12 Indian languages." },
  { name: "Prove", text: "Registered advisers digitally sign their videos and reports (C2PA), so genuine content carries proof." },
  { name: "Pause", text: "A risky payment above ₹5,000 to a non-@valid account gets a 15-minute cooling-off." },
];

export default function Steps() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const panels = gsap.utils.toArray<HTMLElement>(".panel");
      gsap.set(panels, { gridArea: "1 / 1" });
      gsap.set(panels.slice(1), { autoAlpha: 0, y: 60 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=2000", pin: true, scrub: true },
      });
      for (let i = 1; i < panels.length; i++) {
        tl.to(panels[i - 1], { autoAlpha: 0, y: -60 }, "+=0.5")
          .to(panels[i], { autoAlpha: 1, y: 0 });
      }
      tl.to({}, { duration: 0.5 });
    });
  }, { scope: root });

  return (
    <section ref={root} className="flex min-h-screen flex-col justify-center bg-[#102A43] px-6 py-16 text-white">
      <div className="mx-auto w-full max-w-3xl">
        <h2 className="text-3xl font-bold">How one check would work</h2>
        <p className="mt-2 text-slate-300">Proposed design, not a live product.</p>
        <div className="mt-12 grid gap-12">
          {steps.map((s) => (
            <div key={s.name} className="panel">
              <h3 className="text-6xl font-bold">{s.name}</h3>
              <p className="mt-4 text-xl">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
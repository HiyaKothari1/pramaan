"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function verdict(score: number) {
  if (score < 35) return { label: "Green", color: "#1B7F4B", action: "Verified. No extra step." };
  if (score <= 75) return { label: "Amber", color: "#9A5B00", action: "Caution card with reasons." };
  return { label: "Red", color: "#C62828", action: "Block the link and pause payment for 15 minutes." };
}

export default function Verdict() {
  const root = useRef<HTMLElement>(null);
  const [score, setScore] = useState(88);
  const v = verdict(score);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      setScore(0);
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 70%",
        end: "center 40%",
        onUpdate: (self) => setScore(Math.round(self.progress * 88)),
      });
    });
  }, { scope: root });

  return (
    <section ref={root} className="mx-auto max-w-3xl px-6 py-32">
      <h2 className="text-4xl font-bold">One score, plain reasons</h2>
      <p className="mt-3 text-slate-600">Example values. Scroll to see the verdict change.</p>
      <div className="mt-10 rounded-2xl border-4 bg-white p-8" style={{ borderColor: v.color }}>
        <p className="text-7xl font-bold" style={{ color: v.color }}>
          {score}<span className="text-2xl">/100</span>
        </p>
        <p className="mt-2 text-3xl font-semibold" style={{ color: v.color }}>{v.label}</p>
        <p className="mt-3 text-lg">{v.action}</p>
        <div className="mt-6 h-3 rounded-full bg-slate-200">
          <div className="h-3 rounded-full" style={{ width: `${score}%`, background: v.color }} />
        </div>
      </div>
      <p className="mt-6">Green: below 35. Amber: 35 to 75. Red: above 75.</p>
    </section>
  );
}
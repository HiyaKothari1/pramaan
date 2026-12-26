"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const stages = [
  { when: "Day 0", title: "Bait", text: "A reel shows a cloned face and voice of a market leader.", money: "₹0" },
  { when: "Day 0, +15 min", title: "Funnel", text: "He lands in a private WhatsApp group full of bot members.", money: "₹0" },
  { when: "Day 1-3", title: "Trust", text: "The admin uses a real analyst's registration number.", money: "₹5,000" },
  { when: "Day 4-7", title: "Fake app", text: "An APK shows his ₹5,000 has become ₹18,500.", money: "₹50,000" },
  { when: "Day 8-20", title: "Drain", text: "He keeps paying changing accounts, including a fake SEBI tax.", money: "₹6,00,000" },
];

export default function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".rail", {
        scaleY: 0,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: { trigger: "ol", start: "top 70%", end: "bottom 70%", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>(".stage").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 0.6,
          scrollTrigger: { trigger: el, start: "top 80%" },
        });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-4xl font-bold">How Ramesh lost ₹6 lakh in 20 days</h2>
      <p className="mt-3 text-slate-600">
        Illustrative case built from common scam patterns. Ramesh is not a real person.
      </p>
      <ol className="relative mt-10">
        <span aria-hidden="true" className="rail absolute left-0 top-0 h-full w-0.5 bg-[#C62828]" />
        {stages.map((s) => (
          <li key={s.title} className="stage pb-16 pl-6">
            <p className="text-sm text-slate-600">{s.when}</p>
            <h3 className="text-2xl font-semibold">{s.title}</h3>
            <p>{s.text}</p>
            <p className="font-semibold text-[#C62828]">Money at risk: {s.money}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
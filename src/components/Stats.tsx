"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const stats = [
  { value: 19813, prefix: "₹", suffix: " Cr", label: "lost to cyber fraud in India in 2025 (I4C data)" },
  { value: 77, prefix: "", suffix: "%", label: "of that went to investment scams" },
];

export default function Stats() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".num").forEach((el) => {
        const counter = { n: 0 };
        gsap.to(counter, {
          n: Number(el.dataset.value),
          duration: 2,
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => { el.textContent = Math.round(counter.n).toLocaleString("en-IN"); },
        });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} className="bg-[#C62828] px-6 py-16 text-white">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[3fr_2fr]">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-6xl font-bold md:text-8xl">
              {s.prefix}<span className="num" data-value={s.value}>{s.value.toLocaleString("en-IN")}</span>{s.suffix}
            </p>
            <p className="mt-2 text-xl">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
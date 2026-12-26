"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const chat = [
  { when: "Day 0", from: "them", text: "AI block-deal desk. Join our VIP group!", money: 0 },
  { when: "Day 0, +15 min", from: "them", text: "Look, members are posting huge profits today.", money: 0 },
  { when: "Day 1-3", from: "them", text: "SEBI registered analyst. Guaranteed 3x every month.", money: 5000 },
  { when: "Day 4-7", from: "them", text: "Install our app (APK). Your ₹5,000 is now ₹18,500!", money: 50000 },
  { when: "Day 8-20", from: "me", text: "I want to withdraw my money.", money: 600000 },
  { when: "Day 20", from: "them", text: "First pay 20% SEBI tax.", money: 600000 },
];

const rupees = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const total = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const counter = { n: 0 };
      const show = () => { if (total.current) total.current.textContent = rupees(counter.n); };
      const countTo = (n: number) => gsap.to(counter, { n, duration: 0.8, overwrite: true, onUpdate: show });
      show();

      gsap.utils.toArray<HTMLElement>(".bubble").forEach((el, i) => {
        gsap.from(el, {
          opacity: 0,
          y: 40,
          scale: 0.9,
          duration: 0.5,
          scrollTrigger: { trigger: el, start: "top 80%" },
        });
        ScrollTrigger.create({
          trigger: el,
          start: "top 70%",
          onEnter: () => countTo(chat[i].money),
          onLeaveBack: () => countTo(i > 0 ? chat[i - 1].money : 0),
        });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} className="bg-[#ECE5DD] px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-4xl font-bold">How Ramesh lost ₹6 lakh in 20 days</h2>
        <p className="mt-3 text-slate-700">
          Illustrative case and messages. Ramesh is not a real person.
        </p>

        <div className="sticky top-0 z-10 mt-8 rounded-b-2xl bg-[#102A43] p-4 text-center text-white">
          <p className="text-sm">Money lost</p>
          <p className="text-4xl font-bold"><span ref={total}>{rupees(600000)}</span></p>
        </div>

        <ol className="mt-10">
          {chat.map((m) => (
            <li key={m.text} className={`flex pb-24 ${m.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`bubble max-w-[80%] rounded-2xl p-4 shadow ${m.from === "me" ? "bg-[#DCF8C6]" : "bg-white"}`}>
                <p className="text-lg">{m.text}</p>
                <p className="mt-1 text-right text-xs text-slate-500">{m.when}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
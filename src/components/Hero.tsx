"use client";

import { useEffect, useState } from "react";

type Stage = "idle" | "scanning" | "done";

export default function Hero() {
  const [stage, setStage] = useState<Stage>("idle");

  useEffect(() => {
    if (stage !== "scanning") return;
    const id = setTimeout(() => setStage("done"), 1600);
    return () => clearTimeout(id);
  }, [stage]);

  return (
    <section className="grid-bg text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Check before you trust. Pause before you pay.
          </h1>
          <p className="mt-6 max-w-md text-lg text-slate-300">
            A proposed checker for deepfake videos, fake advisers and fake trading apps,
            built for Indian investors.
          </p>
        </div>

        <div className="mx-auto w-full max-w-xs rounded-[2.5rem] border-8 border-black bg-[#ECE5DD] p-4 text-[#102A43] shadow-2xl">
          <p className="border-b border-slate-300 pb-2 font-semibold">VIP Wealth Club (illustrative)</p>

          <div className="relative mt-4 overflow-hidden rounded-xl bg-white p-3">
            <div className="flex h-32 items-center justify-center rounded-lg bg-slate-800 text-4xl text-white" aria-hidden="true">
              &#9654;
            </div>
            <p className="mt-2 font-semibold">Market expert video: guaranteed 3x returns every month!</p>
            {stage === "scanning" && <span className="scan absolute left-0 h-1 w-full bg-[#1B7F4B]" />}
          </div>

          <div aria-live="polite" className="min-h-40">
            {stage === "scanning" && <p className="mt-4 text-center">Checking face, voice and words...</p>}
            {stage === "done" && (
              <div className="mt-3 rounded-xl bg-[#C62828] p-3 text-white">
                <p className="text-xl font-semibold">High risk: 88/100</p>
                <ul className="mt-1 list-disc pl-5 text-sm">
                  <li>Voice appears AI-made</li>
                  <li>Promises guaranteed returns</li>
                  <li>Payee is not an @valid ID</li>
                </ul>
              </div>
            )}
          </div>

          <button
            disabled={stage === "scanning"}
            onClick={() => setStage(stage === "done" ? "idle" : "scanning")}
            className="min-h-11 w-full rounded-full bg-[#102A43] font-semibold text-white"
          >
            {stage === "done" ? "Reset demo" : "Check this message"}
          </button>
          <p className="mt-2 text-center text-xs">Demo only. No real AI check.</p>
        </div>
      </div>
    </section>
  );
}
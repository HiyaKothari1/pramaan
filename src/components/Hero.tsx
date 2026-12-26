"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [checked, setChecked] = useState(false);
  const [seconds, setSeconds] = useState(15 * 60);

  useEffect(() => {
    if (!checked) return;
    const id = setInterval(() => setSeconds((s) => Math.max(s - 1, 0)), 1000);
    return () => clearInterval(id);
  }, [checked]);

  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center">
      <div>
        <h1 className="text-5xl font-bold leading-tight md:text-6xl">
          Check before you trust. Pause before you pay.
        </h1>
        <p className="mt-6 max-w-md text-lg">
          A proposed checker for deepfake videos, fake advisers and fake trading apps,
          built for Indian investors.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-300 bg-white p-6">
        <p className="text-sm text-slate-600">Forwarded message (illustrative)</p>
        <p className="mt-2 text-xl font-semibold">
          Market expert ka video: har mahine 3x return guaranteed!
        </p>

        <button
          onClick={() => { setChecked(!checked); setSeconds(15 * 60); }}
          className="mt-6 min-h-11 rounded-lg bg-[#102A43] px-6 py-2 font-semibold text-white"
        >
          {checked ? "Reset demo" : "Check this message"}
        </button>

        <div aria-live="polite">
          {checked && (
            <div className="mt-6 rounded-xl border-2 border-[#C62828] p-4">
              <p className="text-xl font-semibold text-[#C62828]">High risk (Red)</p>
              <ul className="mt-2 list-disc pl-5">
                <li>Voice appears AI-made</li>
                <li>Promises guaranteed returns</li>
                <li>Payee is not a verified @valid ID</li>
              </ul>
              <p className="mt-3 font-semibold">Payment pause: {time}</p>
            </div>
          )}
        </div>
        <p className="mt-4 text-sm text-slate-600">Demo only. No real AI check happens here.</p>
      </div>
    </section>
  );
}
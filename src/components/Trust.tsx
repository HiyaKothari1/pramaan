const privacy = [
  "Raw media is deleted after the check.",
  "Reports are sent only with your consent.",
  "A genuine signed adviser goes to human review and is never auto-blocked.",
  "You can appeal a verdict.",
];

const targets = [
  { value: "Under 1.8 s", label: "to check a video" },
  { value: "Under 0.2 s", label: "to check text" },
  { value: "94%+", label: "precision goal for year 1" },
];

const team = ["Himadri Mondal", "Hiya Kothari", "Anushka Indoria", "Amrita Gupta"];

export default function Trust() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-4xl font-bold">Privacy by design</h2>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-lg">
          {privacy.map((p) => <li key={p}>{p}</li>)}
        </ul>

        <h2 className="mt-16 text-4xl font-bold">What we aim for</h2>
        <p className="mt-2 text-slate-600">Design targets, not measured results.</p>
        <dl className="mt-6 divide-y divide-slate-300">
          {targets.map((t) => (
            <div key={t.label} className="flex flex-wrap items-baseline gap-x-4 py-4">
              <dt className="text-3xl font-bold">{t.value}</dt>
              <dd>{t.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="bg-[#102A43] px-6 py-12 text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold">Team Last-Mile Leaders</h2>
          <p className="mt-3">{team.join(", ")}</p>
          <p className="mt-6 text-sm text-slate-300">
            NISM Ideathon 2026. PRAMAAN-AI is a proposal, not a live service.
          </p>
        </div>
      </footer>
    </>
  );
}
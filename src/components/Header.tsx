export default function Header() {
  return (
    <header className="border-b border-white/10 bg-[#102A43] text-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-4">
        <span className="mr-auto text-2xl font-bold">PRAMAAN-AI</span>
        <a href="#story" className="py-2">Scam story</a>
        <a href="#verdict" className="py-2">Verdict</a>
        <a href="#how" className="rounded-full bg-white px-5 py-2 font-semibold text-[#102A43]">
          See how one check works
        </a>
      </nav>
    </header>
  );
}
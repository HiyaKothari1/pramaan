import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Story from "@/components/Story";
import Steps from "@/components/Steps";
import Verdict from "@/components/Verdict";
import Trust from "@/components/Trust";

export default function Home() {
  return (
    <>
      <header className="mx-auto max-w-6xl px-6 py-5 text-2xl font-bold">PRAMAAN-AI</header>
      <main>
        <Hero />
        <Stats />
        <Story />
        <Steps />
        <Verdict />
      </main>
      <Trust />
    </>
  );
}
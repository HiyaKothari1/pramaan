import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Story from "@/components/Story";
import Steps from "@/components/Steps";
import Verdict from "@/components/Verdict";
import Trust from "@/components/Trust";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <div id="story"><Story /></div>
        <div id="how"><Steps /></div>
        <div id="verdict"><Verdict /></div>
      </main>
      <Trust />
    </>
  );
}
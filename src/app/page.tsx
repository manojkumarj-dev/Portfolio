import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { AIJourney } from "@/components/AIJourney";
import { AmbientEffects } from "@/components/AmbientEffects";
import { Contact } from "@/components/Contact";
import { DSA } from "@/components/DSA";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Resume } from "@/components/Resume";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <AmbientEffects />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <AIJourney />
        <Achievements />
        <DSA />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

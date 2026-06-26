import ScrollyCanvas from "@/components/ScrollyCanvas";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Resume from "@/components/Resume";
import Timeline from "@/components/Timeline";
import SocialProof from "@/components/SocialProof";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="w-full bg-[#121212] min-h-screen">
      {/* Scroll-linked Image Sequence with Overlay */}
      <ScrollyCanvas />

      {/* Expanded Sections */}
      <About />
      <Projects />
      <Skills />
      <Resume />
      <Timeline />
      <SocialProof />
      <Contact />
    </main>
  );
}

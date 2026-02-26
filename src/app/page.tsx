import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Stack } from "@/components/sections/Stack";
import { Education } from "@/components/sections/Education";
import { Contact, Footer } from "@/components/sections/ContactFooter";
import { TracingBeam } from "@/components/ui/tracing-beam";

export default function Home() {
  return (
    <main className="min-h-screen bg-black antialiased selection:bg-purple-500 selection:text-white">
      <Navbar />
      <Hero />
      <TracingBeam className="px-6">
        <About />
        <Projects />
        <Experience />
        <Education />
        <Stack />
        <Contact />
      </TracingBeam>
      <Footer />
    </main>
  );
}

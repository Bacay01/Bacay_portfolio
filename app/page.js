import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Credentials from "@/components/Credentials";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Work />
      <Skills />
      <About />
      <Credentials />
      <Experience />
      <Contact />
    </main>
  );
}
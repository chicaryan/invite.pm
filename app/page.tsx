import SmoothScrollWrapper from "@/components/SmoothScrollWrapper";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Journey from "@/components/sections/Journey";
import Skills from "@/components/sections/Skills";
import Teachings from "@/components/sections/Teachings";
import Certifications from "@/components/sections/Certifications";
import Gallery from "@/components/sections/Gallery";
import SecurityResources from "@/components/sections/SecurityResources";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import FloatingCTA from "@/components/sections/FloatingCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <SmoothScrollWrapper>
        <main className="bg-background">
          <Hero />
          <About />
          <Journey />
          <Skills />
          <Teachings />
          <Certifications />
          <Gallery />
          <SecurityResources />
          <Contact />
          <Footer />
        </main>
      </SmoothScrollWrapper>
      <FloatingCTA />
    </>
  );
}

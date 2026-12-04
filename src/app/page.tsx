import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Awards from "@/components/sections/Awards";
import Services from "@/components/sections/Services";
import Clients from "@/components/sections/Clients";
import About from "@/components/sections/About";
import CaseStudies from "@/components/sections/CaseStudies";
import AISection from "@/components/sections/AISection";
import Life from "@/components/sections/Life";
import Blog from "@/components/sections/Blog";
import Footer from "@/components/sections/Footer";
import RevealManager from "@/components/RevealManager";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-white px-5 py-3 font-medium text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Awards />
        <Services />
        <Clients />
        <About />
        <CaseStudies />
        <AISection />
        <Life />
        <Blog />
      </main>
      <Footer />
      <RevealManager />
    </>
  );
}

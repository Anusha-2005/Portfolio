import Navbar from "@/components/Navbar";
import AnimatedMain from "@/components/AnimatedMain";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import Leadership from "@/components/Leadership";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <AnimatedMain>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Certifications />
        <Achievements />
        <Leadership />
        <Resume />
        <Contact />
      </AnimatedMain>
      <Footer />
    </div>
  );
}

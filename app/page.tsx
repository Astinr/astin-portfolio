import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Background from "@/components/Background";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import ResumeCenter from "@/components/ResumeCenter";
import Cursor from "@/components/Cursor";
import Terminal from "@/components/Terminal";
import AIChatbot from "@/components/AIChatbot";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main className="relative isolate min-h-screen overflow-x-clip">
        <Background />
        <Cursor />
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Certifications />
        <ResumeCenter />
        <Terminal />
        <Contact />
        <AIChatbot />
      </main>
      <Footer />
    </>
  );
}

import Footer from "@/app/_layouts/Footer/Footer";
import Header from "@/app/_layouts/Header/Header";
import Hero from "@/app/_components/Hero/Hero";
import About from "@/app/_components/About/About";
import Skills from "@/app/_components/Skills/Skills";
import Projects from "@/app/_components/Projects/Projects";
import Experience from "@/app/_components/Experience/Experience";
import Contact from "@/app/_components/Contact/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

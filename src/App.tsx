import { Contact } from "./components/Contact/Contact";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects/Projects";
import { Report } from "./components/Report";
import { SkillMap } from "./components/SkillMap/SkillMap";

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Experience />
        <SkillMap />
        <Report />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

import { Contact } from "./components/Contact/Contact";
import { Credentials } from "./components/Credentials";
import { Experience } from "./components/Experience/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects/Projects";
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
        <Credentials />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

import { CareerMap } from "./components/CareerMap/CareerMap";
import { Contact } from "./components/Contact/Contact";
import { DeckTabs } from "./components/DeckTabs";
import { Credentials } from "./components/Credentials";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects/Projects";

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <DeckTabs />
        <CareerMap />
        <Credentials />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

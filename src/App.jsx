import "./App.css";
import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ExperienceTimeline from "./components/ExperienceTimeline";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900 antialiased transition-colors duration-500 dark:from-slate-950 dark:via-slate-900 dark:to-black dark:text-slate-100">
      <Navbar />
      <main className="space-y-24 py-10">
        <Hero />
        <ExperienceTimeline />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="container-section pb-16 text-center text-sm text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} Mohamed EL HAJJAJI. Tous droits réservés.
      </footer>
    </div>
  );
}

export default App;

import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { DashboardHero } from "./components/DashboardHero";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Certifications } from "./components/Certifications";

function App() {
  const [activePage, setActivePage] = useState("home");

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="flex-1 p-6 overflow-y-auto">
        {activePage === "home" && <DashboardHero />}
        {activePage === "skills" && <Skills />}
        {activePage === "projects" && <Projects />}
        {activePage === "experience" && <Experience />}
        {activePage === "education" && <Education />}
        {activePage === "certifications" && <Certifications />}
        {activePage === "contact" && <Contact />}
      </main>
    </div>
  );
}

export default App;
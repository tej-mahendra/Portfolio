import { useState } from "react";
import projects from "@/data/projects.json";
import { usePreferences, useReveal, useSpotlight } from "@/hooks";
import { LayoutSwitch, SectionDock, ThemeCord } from "@/components/controls";
import {
  About,
  Contact,
  Credentials,
  Experience,
  Hero,
  Projects,
  Skills,
  Stack,
} from "@/components/sections";
import {
  ComingSoon,
  ProjectDetail,
  ResumePrinter,
} from "@/components/overlays";
import { Intro } from "@/components/overlays/Intro/Intro";

export default function App() {
  const { theme, toggleTheme } = usePreferences();
  const [projectSlug, setProjectSlug] = useState(null);
  const [grandOpen, setGrandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useReveal();
  useSpotlight();

  const project = projects.find((p) => p.slug === projectSlug);
  const openResume = () => setResumeOpen(true);

  return (
    <>
      <Intro />
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <div className="progress" aria-hidden="true" />
      <ThemeCord theme={theme} onToggle={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects onOpenProject={setProjectSlug} />
       {/* <Skills /> graph of connected skills: delete this line to remove it */}
        <Stack /> {/* tech stack grid: independent of Skills, delete to remove */}
        <Credentials />
      </main>
      <Contact onResume={openResume} />

      <SectionDock onResume={openResume} />
      <LayoutSwitch grandOpen={grandOpen} onGrand={() => setGrandOpen(true)} />

      {project && (
        <ProjectDetail project={project} onClose={() => setProjectSlug(null)} />
      )}
      {grandOpen && <ComingSoon onClose={() => setGrandOpen(false)} />}
      {resumeOpen && <ResumePrinter onClose={() => setResumeOpen(false)} />}
    </>
  );
}

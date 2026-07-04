import { useState } from "react";

import { About } from "./components/portfolio/About";
import { Education } from "./components/portfolio/Education";
import { CommandPalette } from "./components/portfolio/CommandPalette";
import { Contact } from "./components/portfolio/Contact";
import { CustomCursor } from "./components/portfolio/CustomCursor";
import { Experience } from "./components/portfolio/Experience";
import { Hero } from "./components/portfolio/Hero";
import { Projects } from "./components/portfolio/Projects";
import { Mascot } from "./components/portfolio/Mascot";
import { Navbar } from "./components/portfolio/Navbar";
import { SkillsNetwork } from "./components/portfolio/SkillsNetwork";
import { SmoothScroll } from "./components/portfolio/SmoothScroll";
import { StarField } from "./components/portfolio/StarField";

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Global background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-background"
      />

      {/* StarField / ambient moving lights */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        <StarField />
      </div>

      <SmoothScroll />

      {/* Page content */}
      <div className="relative z-10">
        <CustomCursor />

        <Navbar onOpenPalette={() => setPaletteOpen(true)} />

        <CommandPalette
          open={paletteOpen}
          onOpenChange={setPaletteOpen}
        />

        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <SkillsNetwork />
        <Contact />
        <Mascot />
      </div>
    </main>
  );
}

export default App;
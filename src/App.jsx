import React from "react";
import { GLOBAL_STYLES } from "./theme.js";
import { BackgroundFX, Navbar, Hero, About, Skills, Projects, Education, Achievements, Contact, Footer } from "./components.jsx";

export default function Portfolio() {
  return (
    <div className="sr-root">
      <style>{GLOBAL_STYLES}</style>
      <BackgroundFX />
      <Navbar />
      <main style={{ position: "relative", zIndex: 2 }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

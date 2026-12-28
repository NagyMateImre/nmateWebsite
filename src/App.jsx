import { Routes, Route } from "react-router-dom";
import Landingpage from "./site/landingpage";
import Project from "./site/project";
import Navbar from "./components/Navbar";
import "./responsive.css";
import AnimatedContent from "./components/AnimatedContent";
import SnowFlake from "./components/snowFlake";
import { useState } from "react";


function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Menü"
        className="fixed top-4 left-4 z-50 text-2xl text-white md:hidden"
      >
        {open ? "✕" : "☰"}
      </button>

      <aside
        className={`relative z-10 w-64 h-full shrink-0 overflow-y-auto transition-transform max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-40 max-md:bg-black max-md:pt-16 mt-2 ${
          open ? "max-md:translate-x-0" : "max-md:-translate-x-full"
        }`}
      >
        <Navbar />
      </aside>
    </>
  );
}

export default function App() {
  return (
    <>
    <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
        >
    <div className="relative flex h-screen bg-black">
      <div className="fixed inset-0 pointer-events-none">
        <SnowFlake />
      </div>
      <MobileNav/>
      <main className="relative z-10 flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Landingpage />} />
          <Route path="/project" element={<Project />} />
        </Routes>
      </main>
    </div>
    </AnimatedContent>
    </>
  );
}
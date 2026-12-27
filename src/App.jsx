import { Routes, Route } from "react-router-dom";
import Landingpage from "./site/landingpage";
import Project from "./site/project";
import Navbar from "./components/Navbar";
import "./responsive.css";
import AnimatedContent from "./components/AnimatedContent";
import SnowFlake from "./components/snowFlake";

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

      <aside className="relative z-10 w-64 h-full shrink-0 overflow-y-auto">
        <Navbar />
      </aside>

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
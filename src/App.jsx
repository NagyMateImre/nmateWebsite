import { Routes, Route } from "react-router-dom";
import Landingpage from "./site/landingpage";
import Project from "./site/project";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <div className="fixed top-4 left-4 z-50">
        <Navbar />
      </div>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/project" element={<Project />} />
      </Routes>
    </>
  );
}
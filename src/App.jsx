import React, { Suspense, lazy } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const About = lazy(() => import("./About"));
const Skills = lazy(() => import("./Skills"));
const Projects = lazy(() => import("./Projects"));
const Contact = lazy(() => import("./Contact"));

function App() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="text-center p-5">Loading...</div>}>
        <About />
        <Skills />
        <Projects />
        <Contact />
      </Suspense>
      <Footer />
    </>
  );
}

export default App;

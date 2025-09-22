import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";

import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";
import Resume from "./Resume";
import SkillBars from "./SkillBars";
import Hate from "./Hate";
import Wish from "./Wish";
import ScrollToTop from "./ScrollToTop";

function App() {
  return (
    <>
      {/* Scroll reset on route change */}
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/projects" element={<Layout><Projects /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/resume" element={<Layout><Resume /></Layout>} />
        <Route path="/skills" element={<Layout><SkillBars /></Layout>} />
        <Route path="/hate" element={<Layout><Hate /></Layout>} />
        <Route path="/wish" element={<Layout><Wish /></Layout>} />
      </Routes>
    </>
  );
}

export default App;

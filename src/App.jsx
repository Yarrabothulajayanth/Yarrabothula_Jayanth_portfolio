import Navbar from "./Components/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Networking from "./sections/Networking.jsx";
import Experience from "./sections/Experience.jsx";
import Education from "./sections/Education.jsx";
import Projects from "./sections/Projects.jsx";
import Certifications from "./sections/Certifications.jsx";
import Contact from "./sections/contact.jsx";
import Footer from "./Components/Footer.jsx";


function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Networking />
        <Experience />
        <Education />
        <Projects />
        <Certifications />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default App;

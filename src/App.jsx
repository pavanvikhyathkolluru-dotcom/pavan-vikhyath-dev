
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background min-h-screen text-white font-inter selection:bg-primary selection:text-black scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        {/* We can merge Certs and Leadership into About or separate sections. For flow, keeping them distinct but minimal. */}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

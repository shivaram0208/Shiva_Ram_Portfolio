import React from 'react';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Highlights from './components/Highlights';
import Contact from './components/Contact';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <div className="site-shell">
      <Navbar theme={theme} onThemeToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Highlights />
        <Contact />
      </main>
      <footer className="footer wrap">
        <a className="footer-brand" href="#home">SR<span>.</span></a>
        <p>Designed & built by Shiva Ram P</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}
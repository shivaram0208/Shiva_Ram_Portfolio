import React from 'react';
import { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

const navItems = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Highlights', '#highlights'], ['Contact', '#contact']];

export default function Navbar({ theme, onThemeToggle }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav-wrap">
      <nav className="navbar wrap">
        <a className="brand" href="#home" aria-label="Shiva Ram home">SR<span>.</span></a>
        <button className="mobile-menu icon-btn" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className={`nav-links ${open ? 'is-open' : ''}`}>
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <button className="icon-btn theme-btn" onClick={onThemeToggle} aria-label="Toggle color theme">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="nav-resume" href="/resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
        </div>
      </nav>
    </header>
  );
}
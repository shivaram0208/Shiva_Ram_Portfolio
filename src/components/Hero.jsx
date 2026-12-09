import React from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Download, Code2, Sparkles } from 'lucide-react';
import { profile } from '../data';

export default function Hero() {
  return (
    <section className="hero wrap" id="home">
      <div className="hero-content">
        <div className="availability"><span className="pulse-dot" /> OPEN TO LEARNING & OPPORTUNITIES</div>
        <p className="hero-kicker">HELLO, I'M</p>
        <h1>Shiva Ram <span className="name-accent">P.</span></h1>
        <h2>I turn ideas into <span>working software.</span></h2>
        <p className="hero-summary">
          AI-ML engineering student, developer and problem solver. I enjoy building
          practical applications across software development, data and intelligent systems.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
          <a className="btn btn-quiet" href="/resume.pdf" download="Shiva_Ram_Resume.pdf"><Download size={17} /> Download CV</a>
        </div>
        <div className="hero-socials">
          <a href="mailto:shivaramp0208@gmail.com" aria-label="Email Shiva Ram"><Mail /></a>
          <a href="#coding" aria-label="Coding profiles"><Code2 /></a>
          <span className="social-note">Based in Tamil Nadu, India</span>
        </div>
      </div>
      <div className="hero-art" aria-label="Decorative developer illustration">
        <div className="art-grid" />
        <div className="art-ring ring-a" /><div className="art-ring ring-b" />
        <div className="code-window">
          <div className="window-bar"><i /><i /><i /><span>shiva_ram.java</span></div>
          <div className="code-lines">
            <p><b>01</b><span className="code-purple">public class</span> <span className="code-yellow">Developer</span> {'{'}</p>
            <p><b>02</b> &nbsp;<span className="code-purple">String</span> mindset = <span className="code-green">"Build"</span>;</p>
            <p><b>03</b> &nbsp;<span className="code-purple">while</span> (learning) {'{'}</p>
            <p><b>04</b> &nbsp;&nbsp;solveProblems();</p>
            <p><b>05</b> &nbsp;&nbsp;createProjects();</p>
            <p><b>06</b> &nbsp;{'}'}</p>
            <p><b>07</b>{'}'}</p>
            <p className="code-cursor">▍</p>
          </div>
        </div>
        <div className="floating-label label-one"><Sparkles size={15} /> Curious by nature</div>
        <div className="floating-label label-two"><span className="mini-green" /> Always building</div>
        <div className="art-caption">LEARN <span>·</span> BUILD <span>·</span> IMPROVE</div>
      </div>
      <a href="#about" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
    </section>
  );
}
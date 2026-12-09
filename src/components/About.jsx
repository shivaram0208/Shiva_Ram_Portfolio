import React from 'react';
import { GraduationCap, MapPin, CalendarDays, BookOpen } from 'lucide-react';
import { profile } from '../data';

export default function About() {
  return (
    <section className="section wrap" id="about">
      <div className="section-heading">
        <p className="eyebrow">01 / ABOUT</p>
        <h2>A little <span>about me.</span></h2>
        <p className="section-intro">The person behind the projects.</p>
      </div>
      <div className="about-layout">
        <div className="about-copy">
          <p className="lead-copy">I'm <strong>Shiva Ram</strong>, an engineering student focused on software development and AI-ML.</p>
          <p>I like understanding how things work, breaking complex problems into smaller pieces and building solutions that are useful in the real world. My project experience spans Java desktop applications, backend APIs, databases, satellite imagery analysis and IoT-based monitoring.</p>
          <p>I'm continuously improving my programming fundamentals, data structures and algorithms, and full-stack development skills.</p>
        </div>
        <div className="education-card">
          <div className="education-icon"><GraduationCap size={23} /></div>
          <p className="card-eyebrow">EDUCATION</p>
          <h3>{profile.education}</h3>
          <p className="muted">{profile.college}</p>
          <div className="education-meta">
            <span><CalendarDays size={15} /> {profile.graduation}</span>
            <span><MapPin size={15} /> Tamil Nadu, India</span>
          </div>
          <div className="cgpa-row"><span>CGPA (till 2nd semester)</span><strong>{profile.cgpa}<small> / 10</small></strong></div>
        </div>
      </div>
      <div className="education-history">
        <div><BookOpen size={17} /><span><strong>HSC</strong> · KV Matric Hr Sec School</span><b>89.17%</b><small>2023–2025</small></div>
        <div><BookOpen size={17} /><span><strong>SSLC</strong> · S.E.S Matric Hr Sec School</span><b>92.60%</b><small>2022–2023</small></div>
      </div>
    </section>
  );
}
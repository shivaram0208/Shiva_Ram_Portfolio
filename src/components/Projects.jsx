import React from 'react';
import { ArrowUpRight, Database, Satellite, Cpu } from 'lucide-react';
import { projects } from '../data';

const icons = [Satellite, Database];

export default function Projects() {
  return (
    <section className="section wrap" id="projects">
      <div className="section-heading">
        <p className="eyebrow">03 / SELECTED WORK</p>
        <h2>Things I've <span>built.</span></h2>
        <p className="section-intro">A selection of projects and the problems they aim to solve.</p>
      </div>
      <div className="projects-list">
        {projects.map((project, index) => {
          const Icon = icons[index] || Cpu;
          return (
            <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <div className="project-meta"><span>{project.type}</span><span>{project.year}</span></div>
                <h3>{project.name}</h3>
                <h4>{project.subtitle}</h4>
                <p>{project.description}</p>
                <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              </div>
              <div className="project-symbol"><Icon size={35} strokeWidth={1.25} /><span>PROJECT<br />OVERVIEW</span></div>
            </article>
          );
        })}
      </div>
      <p className="project-footnote">Project descriptions and technology lists are based on the details in my resume.</p>
    </section>
  );
}
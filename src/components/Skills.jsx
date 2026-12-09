import React from 'react';
import { Code2 } from 'lucide-react';
import { skills } from '../data';

export default function Skills() {
  return (
    <section className="section section-tinted" id="skills">
      <div className="wrap">
        <div className="section-heading">
          <p className="eyebrow">02 / TOOLKIT</p>
          <h2>Skills I bring <span>to the table.</span></h2>
          <p className="section-intro">Technologies and tools listed in my current learning and project toolkit.</p>
        </div>
        <div className="skills-grid">
          {skills.map((group, index) => (
            <article className="skill-card" key={group.group}>
              <div className="skill-card-top"><span className="skill-index">0{index + 1}</span><Code2 size={18} /></div>
              <h3>{group.group}</h3>
              <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
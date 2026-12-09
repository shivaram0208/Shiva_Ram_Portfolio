import React from 'react';
import { Award, Trophy, Medal, ExternalLink, Code2 } from 'lucide-react';
import { achievements, certifications, codingProfiles } from '../data';

export default function Highlights() {
  return (
    <>
      <section className="section section-tinted" id="highlights">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">04 / MILESTONES</p>
            <h2>Highlights & <span>recognition.</span></h2>
          </div>
          <div className="highlights-grid">
            <div className="highlight-column">
              <h3 className="column-title"><Trophy size={18} /> Achievements</h3>
              {achievements.map((item, i) => (
                <article className="timeline-item" key={item.title}>
                  <div className="timeline-marker">{i === 0 ? <Trophy size={16} /> : <Medal size={16} />}</div>
                  <div><h4>{item.title}</h4><p>{item.detail}</p><small>{item.org}</small></div>
                </article>
              ))}
            </div>
            <div className="highlight-column">
              <h3 className="column-title"><Award size={18} /> Certifications</h3>
              {certifications.map(([name, issuer]) => (
                <article className="cert-item" key={name}>
                  <span className="cert-icon"><Award size={16} /></span>
                  <div><h4>{name}</h4><small>{issuer} · 2026</small></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section wrap coding-section" id="coding">
        <div className="section-heading">
          <p className="eyebrow">05 / PROBLEM SOLVING</p>
          <h2>My coding <span>profiles.</span></h2>
          <p className="section-intro">Practice, consistency and a habit of learning through challenges.</p>
        </div>
        <div className="coding-grid">
          {codingProfiles.map((item, i) => (
            <article className="coding-card" key={item.name}>
              <div className="coding-card-top"><Code2 size={18} /><span>0{i + 1}</span></div>
              <h3>{item.name}</h3><p>{item.stat}</p><small>{item.extra}</small>
            </article>
          ))}
        </div>
        <p className="project-footnote">Profile URLs were not included in the resume. Add your public profile links before publishing.</p>
      </section>
    </>
  );
}
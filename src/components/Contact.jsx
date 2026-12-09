import React from 'react';
import { Mail, Phone, ArrowUpRight, Download } from 'lucide-react';
import { profile } from '../data';

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="wrap contact-inner">
        <p className="eyebrow">06 / GET IN TOUCH</p>
        <h2>Let's build something<br /><span>meaningful.</span></h2>
        <p className="contact-description">Have an opportunity, a project idea or just want to connect? My inbox is open.</p>
        <a className="btn btn-primary contact-cta" href={`mailto:${profile.email}`}>Send me an email <ArrowUpRight size={18} /></a>
        <div className="contact-details">
          <a href={`mailto:${profile.email}`}><Mail size={17} /><span>{profile.email}</span></a>
          <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={17} /><span>{profile.phone}</span></a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={17} /><span>View resume</span></a>
        </div>
      </div>
    </section>
  );
}
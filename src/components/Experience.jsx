import { ArrowUpRight, Boxes, Building2, ShieldCheck } from 'lucide-react';
import { experience } from '../data/portfolioData.js';
import './Experience.css';

const experienceIcons = [Boxes, Building2, ShieldCheck];

export default function Experience() {
  return (
    <section className="section section-dark experience-section" id="experience">
      <div className="container experience-layout">
        <div className="experience-intro">
          <p className="eyebrow eyebrow-light">Experience &amp; systems</p>
          <h2>Technical depth. Practical delivery.</h2>
          <p>
            I care about the whole system: how it feels to use, how it behaves under real constraints, and how confidently it can be operated after launch.
          </p>
          <a className="experience-contact-link" href="#contact">
            Let’s talk about your build <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="experience-list">
          {experience.map((item, index) => {
            const Icon = experienceIcons[index] || Boxes;
            return (
              <article className="experience-item" key={item.title}>
                <div className="experience-icon"><Icon size={19} /></div>
                <div className="experience-copy">
                  <span>{item.period}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

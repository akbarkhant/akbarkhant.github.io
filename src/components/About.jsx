import { ArrowUpRight, Check } from 'lucide-react';
import { about } from '../data/portfolioData.js';
import './About.css';

export default function About() {
  return (
    <section className="section section-light about-section" id="about">
      <div className="container about-layout">
        <div className="about-heading">
          <p className="eyebrow">{about.eyebrow}</p>
          <h2>{about.title}</h2>
          <a className="about-link" href="#experience">
            How I work <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="about-details">
          <p className="about-description">{about.description}</p>
          <ul className="about-focus-list">
            {about.focusAreas.map((area) => (
              <li key={area}><span><Check size={14} aria-hidden="true" /></span>{area}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

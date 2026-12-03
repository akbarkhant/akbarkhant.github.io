import { ArrowUpRight, Layers3, Network, Server, Workflow } from 'lucide-react';
import { services } from '../data/portfolioData.js';
import './Services.css';

const serviceIcons = { Layers3, Network, Server, Workflow };

export default function Services() {
  return (
    <section className="section section-light" id="services">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">What I build</p>
          <h2>Engineering for the whole journey.</h2>
          <p>One engineering partner from the first technical decision through a stable, supportable launch.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span className="service-icon"><Icon size={21} strokeWidth={1.8} /></span>
                  <span className="service-number">{service.number}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a className="service-link" href="#estimator">
                  Scope a project <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

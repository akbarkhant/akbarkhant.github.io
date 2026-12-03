import { Braces, Database, PanelsTopLeft, ServerCog } from 'lucide-react';
import { techStack } from '../data/portfolioData.js';
import './TechStack.css';

const stackIcons = [Braces, PanelsTopLeft, Database];

export default function TechStack() {
  return (
    <section className="section section-soft" id="skills">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Engineering toolkit</p>
          <h2>The right tool for the system.</h2>
          <p>Comfortable working across application code, data systems, and the infrastructure they rely on.</p>
        </div>
        <div className="stack-matrix">
          {techStack.map((group, index) => {
            const Icon = stackIcons[index] || ServerCog;
            return (
              <article className="stack-group" key={group.category}>
                <div className="stack-group-heading">
                  <span className="stack-group-icon"><Icon size={19} /></span>
                  <span className="stack-group-index">0{index + 1}</span>
                </div>
                <h3>{group.category}</h3>
                <p>{group.description}</p>
                <div className="stack-item-list">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { heroRoles } from '../data/portfolioData.js';
import './Hero.css';

export default function Hero() {
  const [typedRole, setTypedRole] = useState('');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setTypedRole(heroRoles[0]);
      return undefined;
    }

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeout;

    const typeNextCharacter = () => {
      const currentRole = heroRoles[roleIndex];
      characterIndex += deleting ? -1 : 1;
      setTypedRole(currentRole.slice(0, characterIndex));

      let delay = deleting ? 38 : 76;
      if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        delay = 1450;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % heroRoles.length;
        delay = 280;
      }

      timeout = window.setTimeout(typeNextCharacter, delay);
    };

    timeout = window.setTimeout(typeNextCharacter, 450);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <section className="hero section-dark" id="home">
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="hero-center">
        {/* REPLACE WITH CIRCULAR PORTRAIT: /assets/avatar.jpg */}
        <div className="image-placeholder hero-avatar" role="img" aria-label="Circular portrait placeholder">
          <span>Portrait<br />112 × 112</span>
        </div>
        <h1>Hi, I am Akbar Khan</h1>
        <p className="hero-role" aria-label={typedRole || heroRoles[0]}>
          <span aria-hidden="true">{typedRole || '\u00a0'}</span>
          <span className="typing-caret" aria-hidden="true" />
        </p>
        <p className="hero-description">
          Full-stack products. Self-hosted VPS. Offline enterprise systems.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#estimator">
            Start a Project <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a className="button button-ghost" href="#projects">Explore Work</a>
        </div>
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to About">
        <ArrowDown size={25} aria-hidden="true" />
      </a>
    </section>
  );
}

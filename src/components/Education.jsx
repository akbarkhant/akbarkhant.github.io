import { useEffect, useRef } from 'react';
import { ArrowUpRight, Code2, GraduationCap } from 'lucide-react';
import './Education.css';

const milestones = [
  {
    step: '01 · FOUNDATION',
    title: 'Matriculation',
    icon: GraduationCap,
    description:
      'Built a foundation in academics, discipline, and practical problem-solving. Early curiosity about software grew into a drive to understand how things work and build them.',
    highlights: ['Foundational academics', 'Discipline', 'Early software-building roots'],
  },
  {
    step: '02 · CURRENT',
    title: 'HSSC-I · APS Ordnance RWP',
    icon: Code2,
    description:
      'Currently studying Intermediate at APS Ordnance, Rawalpindi, while building full-stack software, local-network systems, and self-hosted infrastructure projects.',
    highlights: ['Full-stack software', 'Local-network systems', 'Self-hosted infrastructure'],
  },
];

export default function Education() {
  const storyRef = useRef(null);

  useEffect(() => {
    const story = storyRef.current;
    if (!story || !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -6% 0px' },
    );

    story.classList.add('has-scroll-reveal');
    story.querySelectorAll('.education-milestone').forEach((milestone) => observer.observe(milestone));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section section-dark education-section" id="education">
      <div className="container education-layout">
        <div className="education-intro">
          <p className="eyebrow eyebrow-light">Education</p>
          <h2>Learning in class. Building beyond it.</h2>
          <p>
            A path from strong foundations to current studies alongside hands-on software engineering.
          </p>
          <a className="education-contact-link" href="#projects">
            See what I’m building <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="education-story" ref={storyRef}>
          {milestones.map((milestone) => {
            const Icon = milestone.icon;
            return (
              <article className="education-milestone" key={milestone.step}>
                <div className="education-marker" aria-hidden="true"><Icon size={18} /></div>
                <div className="education-card">
                  <span className="education-step">{milestone.step}</span>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                  <ul className="education-highlights" aria-label={`${milestone.title} highlights`}>
                    {milestone.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

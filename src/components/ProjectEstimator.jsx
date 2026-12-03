import { useMemo, useState } from 'react';
import { ArrowRight, Check, Clock3, Layers3, Send } from 'lucide-react';
import './ProjectEstimator.css';

const features = [
  { id: 'auth', label: 'Authentication & role-based access', weeks: 1, stack: ['JWT / secure sessions', 'Role-based access'] },
  { id: 'database', label: 'Database architecture & data modeling', weeks: 1, stack: ['PostgreSQL', 'SQL Server'] },
  { id: 'offline', label: 'Offline LAN / IIS setup', weeks: 2, stack: ['ASP.NET Core', 'Angular', 'Windows IIS'] },
  { id: 'deployment', label: 'Linux VPS + Nginx + SSL deployment', weeks: 1, stack: ['Linux VPS', 'Nginx', 'PM2'] },
  { id: 'ai', label: 'AI integration', weeks: 2, stack: ['AI API integration', 'Secure service layer'] },
];

export default function ProjectEstimator({ onSendScope }) {
  const [selectedFeatures, setSelectedFeatures] = useState(['database']);

  const estimate = useMemo(() => {
    const selected = features.filter((feature) => selectedFeatures.includes(feature.id));
    const weeks = 2 + selected.reduce((total, feature) => total + feature.weeks, 0);
    const stack = [...new Set(selected.flatMap((feature) => feature.stack))];
    if (!selectedFeatures.includes('offline')) stack.unshift('React / Angular');
    if (!selectedFeatures.includes('database')) stack.push('PostgreSQL');
    return { selected, weeks, stack };
  }, [selectedFeatures]);

  const toggleFeature = (id) => {
    setSelectedFeatures((current) =>
      current.includes(id) ? current.filter((featureId) => featureId !== id) : [...current, id],
    );
  };

  const sendScope = () => {
    onSendScope({
      items: estimate.selected.length
        ? estimate.selected.map((feature) => feature.label)
        : ['Core product build (feature selection is open)'],
      timeline: `${estimate.weeks}–${estimate.weeks + 2} weeks`,
      stack: estimate.stack,
    });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="estimator-section section section-soft" id="estimator">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Plan your build</p>
          <h2>A useful first estimate, in a few clicks.</h2>
          <p>Choose the capabilities you have in mind. We can refine delivery and architecture together.</p>
        </div>

        <div className="estimator-panel">
          <div className="estimator-options">
            <div className="estimator-subheading">
              <span className="estimator-step">01</span>
              <div><h3>What does your project need?</h3><p>Select all that apply.</p></div>
            </div>
            <div className="feature-options">
              {features.map((feature) => (
                <label className={`feature-option${selectedFeatures.includes(feature.id) ? ' selected' : ''}`} key={feature.id}>
                  <input
                    type="checkbox"
                    checked={selectedFeatures.includes(feature.id)}
                    onChange={() => toggleFeature(feature.id)}
                  />
                  <span className="custom-check" aria-hidden="true"><Check size={14} /></span>
                  <span>{feature.label}</span>
                </label>
              ))}
            </div>
          </div>

          <aside className="estimate-result" aria-live="polite">
            <div className="estimate-result-heading">
              <span className="estimate-icon"><Layers3 size={18} /></span>
              <span>YOUR PROJECT SNAPSHOT</span>
            </div>
            <div className="estimate-timeline">
              <Clock3 size={18} aria-hidden="true" />
              <div><span>Estimated delivery</span><strong>{estimate.weeks}–{estimate.weeks + 2} weeks</strong></div>
            </div>
            <div className="recommended-stack">
              <span className="result-label">RECOMMENDED STARTING STACK</span>
              <div className="stack-tags">
                {estimate.stack.map((item) => <span className="stack-tag" key={item}>{item}</span>)}
              </div>
            </div>
            <p className="estimate-disclaimer">Indicative planning range; final scope, integrations, and review cycles can change delivery.</p>
            <button type="button" className="button button-primary estimator-submit" onClick={sendScope}>
              Send This Scope to Akbar <Send size={15} aria-hidden="true" />
            </button>
            <span className="estimate-followup">Adds this scope to your project brief <ArrowRight size={13} aria-hidden="true" /></span>
          </aside>
        </div>
      </div>
    </section>
  );
}

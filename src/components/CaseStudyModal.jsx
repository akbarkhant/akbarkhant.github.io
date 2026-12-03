import { useEffect, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import './CaseStudyModal.css';

export default function CaseStudyModal({ project, onClose }) {
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(document.activeElement);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const dialog = event.currentTarget.querySelector('[role="dialog"]');
      const focusable = dialog?.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="case-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-modal-title">
        <div className="case-modal-header">
          <div>
            <span className="case-modal-eyebrow">ARCHITECTURE CASE STUDY · {project.category.toUpperCase()}</span>
            <h2 id="case-modal-title">{project.name}</h2>
            <p>{project.type}</p>
          </div>
          <button ref={closeButtonRef} className="case-modal-close" type="button" onClick={onClose} aria-label="Close case study">
            <X size={20} />
          </button>
        </div>

        <div className="case-modal-body">
          <div className="case-detail">
            <span className="case-detail-number">01</span>
            <div><h3>The problem</h3><p>{project.problem}</p></div>
          </div>
          <div className="case-detail">
            <span className="case-detail-number">02</span>
            <div><h3>System architecture</h3><p>{project.architecture}</p></div>
          </div>
          <div className="case-detail">
            <span className="case-detail-number">03</span>
            <div><h3>Security &amp; infrastructure</h3><p>{project.security}</p></div>
          </div>

          <div className="case-outcomes">
            <h3><CheckCircle2 size={17} /> Outcomes &amp; delivery</h3>
            <ul>{project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
          </div>

          <div className="case-modal-tech">
            <span>TECHNOLOGIES</span>
            <div>{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
          </div>
        </div>

        <div className="case-modal-footer">
          <span>Interested in a similar system?</span>
          <a className="button button-primary" href="#contact" onClick={onClose}>
            Discuss a project <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}

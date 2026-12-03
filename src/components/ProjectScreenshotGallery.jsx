import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import './ProjectScreenshotGallery.css';

export default function ProjectScreenshotGallery({ projectName, category, screenshots }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const activeScreenshot = screenshots[activeIndex];

  const openGallery = (event) => {
    triggerRef.current = event.currentTarget;
    setIsOpen(true);
  };

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + screenshots.length) % screenshots.length);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % screenshots.length);
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      } else if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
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
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [isOpen, screenshots.length]);

  return (
    <>
      <div className="project-screenshot-gallery">
        <button
          className="project-preview-button"
          type="button"
          onClick={openGallery}
          aria-haspopup="dialog"
          aria-label={`View ${activeScreenshot.title} screenshot for ${projectName}; browse all ${screenshots.length} pages`}
        >
          <img src={activeScreenshot.src} alt={activeScreenshot.alt} loading="lazy" />
          <span className="project-preview-overlay">
            <span className="project-preview-title">
              <strong>{activeScreenshot.title}</strong>
              <small>Click to browse screenshots</small>
            </span>
            <span className="project-preview-count"><Images size={14} /> {activeIndex + 1} / {screenshots.length}</span>
          </span>
          <span className="project-category">{category}</span>
        </button>
        <div className="project-gallery-controls">
          <span aria-live="polite">{activeScreenshot.title} <span>· {activeIndex + 1} of {screenshots.length}</span></span>
          <div>
            <button type="button" onClick={showPrevious} aria-label={`Previous ${projectName} screenshot`}>
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={showNext} aria-label={`Next ${projectName} screenshot`}>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="screenshot-viewer-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <section
            ref={dialogRef}
            className="screenshot-viewer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="screenshot-viewer-title"
          >
            <header className="screenshot-viewer-header">
              <div>
                <span className="screenshot-viewer-eyebrow">{projectName} · PROJECT SCREENS</span>
                <h2 id="screenshot-viewer-title">{activeScreenshot.title}</h2>
                <p>{activeIndex + 1} of {screenshots.length} screens <span>· Use ← → to browse</span></p>
              </div>
              <button
                ref={closeButtonRef}
                className="screenshot-viewer-close"
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close screenshot gallery"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            <div className="screenshot-viewer-stage">
              <button type="button" onClick={showPrevious} aria-label="Previous screenshot">
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <img src={activeScreenshot.src} alt={activeScreenshot.alt} />
              <button type="button" onClick={showNext} aria-label="Next screenshot">
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>

            <nav className="screenshot-thumbnails" aria-label={`${projectName} screenshots`}>
              {screenshots.map((screenshot, index) => (
                <button
                  type="button"
                  className={index === activeIndex ? 'active' : ''}
                  key={screenshot.src}
                  aria-pressed={index === activeIndex}
                  onClick={() => setActiveIndex(index)}
                >
                  <img src={screenshot.src} alt="" loading="lazy" />
                  <span>{screenshot.title}</span>
                </button>
              ))}
            </nav>
          </section>
        </div>
      )}
    </>
  );
}

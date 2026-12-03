import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Layers3 } from 'lucide-react';
import { projects } from '../data/portfolioData.js';
import CaseStudyModal from './CaseStudyModal.jsx';
import ProjectScreenshotGallery from './ProjectScreenshotGallery.jsx';
import './Projects.css';

const categories = ['All', 'Full-Stack Web', 'Enterprise & LAN', 'APIs & Backend'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const visibleProjects = activeCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === activeCategory);

  return (
    <section className="section section-light" id="projects">
      <div className="container">
        <div className="section-heading projects-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Built to solve real problems.</h2>
          </div>
          <p>Product engineering across the web, enterprise networks, and production infrastructure.</p>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              className={`project-filter${activeCategory === category ? ' active' : ''}`}
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid" aria-live="polite">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.id}>
              {project.screenshots?.length ? (
                <ProjectScreenshotGallery
                  projectName={project.name}
                  category={project.category}
                  screenshots={project.screenshots}
                />
              ) : (
                /* REPLACE WITH PROJECT SCREENSHOT: /assets/[project-name].jpg */
                <div className="image-placeholder project-preview" role="img" aria-label={`${project.name} screenshot placeholder`}>
                  <span>{project.name}<br />16:9 screenshot placeholder</span>
                  <span className="project-category">{project.category}</span>
                </div>
              )}
              <div className="project-content">
                <div className="project-title-row">
                  <div>
                    <span className="project-type">{project.type}</span>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="project-mark" aria-hidden="true"><Layers3 size={17} /></span>
                </div>
                <p className="project-summary">{project.summary}</p>
                <div className="project-tech" aria-label="Technology stack">
                  {project.tech.map((item) => <span key={item}>{item}</span>)}
                </div>
                <div className="project-actions">
                  <button className="project-architecture" type="button" onClick={() => setActiveProject(project)}>
                    Read Architecture &amp; Specs <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                  <div className="project-external-links">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`}>
                        <ExternalLink size={16} />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`${project.name} repository`}>
                        <Github size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {activeProject && <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />}
    </section>
  );
}

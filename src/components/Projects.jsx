import { useState } from 'react';
import { developmentProjects, erpProjects, seoProjects } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';
import './Projects.css';

const GROUPS = [
  {
    id: 'seo',
    label: 'SEO Projects',
    marker: '01',
    description: 'Technical, on-page, and off-page SEO campaigns across diverse client websites.',
    projects: seoProjects,
  },
  {
    id: 'development',
    label: 'Frontend & Web Development',
    marker: '02',
    description: 'Responsive web applications, admin panels, and user interfaces built with modern frameworks.',
    projects: developmentProjects,
  },
  {
    id: 'erp',
    label: 'ERP & Oracle D2K',
    marker: '03',
    description: 'Enterprise resource planning systems and Oracle D2K forms and report customizations.',
    projects: erpProjects.slice(0, 4),
  },
];

const PROJECT_LABELS = {
  'hiringscout-ai': 'HiringScout.ai',
  'ellax-estates': 'Ella X Estates',
  skillinventory: 'SkillInventory – Clavis Digital',
  'newton-erp': 'Newton ERP',
};

function projectName(project) {
  return PROJECT_LABELS[project.id] ?? project.name;
}

function hasDocumentedScope(project) {
  if (!project.scope) return false;
  return !/not supplied|not provided|not itemized|not verified|^listed as .*project reference|^project reference supplied|^company project reference supplied|^original resume project reference/i.test(project.scope);
}

function ProjectDetails({ project, group }) {
  const documentedScope = hasDocumentedScope(project);
  const hasDocumentedDetails = documentedScope
    || project.responsibilities?.length
    || project.technologies?.length
    || project.outcomes?.length;
  const websiteUrl = project.url && project.urlVerified !== false ? project.url : null;

  return (
    <article className="dossier-detail" id="dossier-detail" aria-live="polite" aria-atomic="true">
      <div className="dossier-detail-top">
        <div>
          <span className="section-code">DOSSIER {group.marker} // {group.label.toUpperCase()}</span>
          <h3>{projectName(project)}</h3>
        </div>
        <span className="dossier-status">PROJECT REFERENCE</span>
      </div>
      <p className="dossier-industry"><span className="micro-label">CATEGORY</span>{group.label}</p>
      {project.industry && !project.industry.startsWith('Not verified') && (
        <p className="dossier-industry"><span className="micro-label">INDUSTRY</span>{project.industry}</p>
      )}
      <div className="dossier-detail-copy">
        <h4>Documented project information</h4>
        {documentedScope ? (
          <p>{project.scope}</p>
        ) : !hasDocumentedDetails ? (
          <p className="source-note">Detailed project information is not available in the supplied resume.</p>
        ) : null}
      </div>
      {project.role && (
        <div className="dossier-info-block">
          <span className="micro-label">{group.id === 'seo' ? 'RELATED DOCUMENTED CONTEXT' : 'DOCUMENTED ROLE'}</span>
          <p>{project.role}</p>
        </div>
      )}
      {project.responsibilities?.length > 0 && (
        <div className="dossier-info-block">
          <span className="micro-label">RESPONSIBILITIES</span>
          <ul className="responsibility-list">
            {project.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
          </ul>
        </div>
      )}
      {project.technologies?.length > 0 && (
        <div className="dossier-info-block">
          <span className="micro-label">TECHNOLOGIES</span>
          <ul className="inline-tags">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </div>
      )}
      {project.outcomes?.length > 0 && (
        <div className="dossier-info-block">
          <span className="micro-label">DOCUMENTED OUTCOMES</span>
          <ul className="responsibility-list">
            {project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
          </ul>
        </div>
      )}
      {websiteUrl && (
        <div className="dossier-link-row">
          <span className="micro-label">WEBSITE</span>
          <a href={websiteUrl} target="_blank" rel="noopener noreferrer">{websiteUrl.replace(/^https?:\/\//, '')} <span aria-hidden="true">↗</span></a>
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  const [activeGroup, setActiveGroup] = useState(GROUPS[0]);
  const [selectedId, setSelectedId] = useState(GROUPS[0].projects[0].id);
  const activeProject = activeGroup.projects.find((project) => project.id === selectedId) ?? activeGroup.projects[0];

  const selectGroup = (group) => {
    setActiveGroup(group);
    setSelectedId(group.projects[0].id);
  };

  return (
    <section id="projects" className="content-section anchor-section dossiers-section" aria-labelledby="projects-title">
      <SectionHeading
        code="SECTION 03 // AUDITED EXECUTION"
        title="Signature Production Case Dossiers"
        id="projects-title"
      />
      <nav className="project-category-tabs" aria-label="Project categories">
        {GROUPS.map((group) => (
          <button
            className={`dossier-tab${activeGroup.id === group.id ? ' is-selected' : ''}`}
            key={group.id}
            type="button"
            aria-pressed={activeGroup.id === group.id}
            onClick={() => selectGroup(group)}
          >
            <span className="dossier-tab-title">
              <span className="dossier-tab-marker">{group.marker}</span>
              <span>{group.label}</span>
            </span>
            <span className="dossier-tab-desc">{group.description}</span>
          </button>
        ))}
      </nav>
      <div className="dossier-interface project-browser">
        <aside className="dossier-sidebar" aria-label={`${activeGroup.label} project selector`}>
          <div className="dossier-list" aria-label={`${activeGroup.label} list`}>
            {activeGroup.projects.map((project, index) => (
              <button
                className={`dossier-choice${activeProject.id === project.id ? ' is-selected' : ''}`}
                key={project.id}
                type="button"
                aria-pressed={activeProject.id === project.id}
                aria-controls="dossier-detail"
                onClick={() => setSelectedId(project.id)}
              >
                <span className="dossier-icon" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span className="dossier-choice-copy">
                  <span className="dossier-meta">{activeGroup.label.toUpperCase()}</span>
                  <strong>{projectName(project)}</strong>
                  {project.shortDescription && (
                    <span className="dossier-choice-desc">{project.shortDescription}</span>
                  )}
                </span>
                <span className="dossier-chevron" aria-hidden="true">›</span>
              </button>
            ))}
          </div>
        </aside>
        <ProjectDetails project={activeProject} group={activeGroup} />
      </div>
    </section>
  );
}

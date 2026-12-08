import { useState } from 'react';
import { experience } from '../data/portfolio';
import './Experience.css';
import SectionHeading from './ui/SectionHeading';

const experienceRoles = experience.flatMap((entry, entryIndex) => (
  entry.roles.map((role, roleIndex) => ({ entry, role, entryIndex, roleIndex }))
));

const formatDuration = (duration) => duration.replace(' - ', ' – ');

function CompanyMark({ entry, loading = 'lazy' }) {
  if (!entry.logo) {
    return <span className="company-mark company-mark-text" aria-hidden="true">{entry.company.split(/\s+/).map((word) => word[0]).slice(0, 2).join('')}</span>;
  }
  return <img className="company-mark" src={entry.logo} alt="" loading={loading} />;
}

function ExperienceDetails({ entry, role }) {
  const employmentType = role.employmentType
    ?? entry.employmentType
    ?? (role.role.includes('(Freelancer)') ? 'Freelance' : 'Not specified');

  return (
    <article className="experience-detail-card" aria-live="polite">
      <header className="experience-detail-header">
        <div className="experience-company-heading">
          <CompanyMark entry={entry} loading="eager" />
          <div>
            <span className="section-code">EMPLOYMENT RECORD</span>
            <h4>{entry.company}</h4>
          </div>
        </div>
        <span className="experience-duration">{formatDuration(role.duration)}</span>
      </header>

      <div className="experience-facts">
        <div>
          <span className="micro-label">DESIGNATION</span>
          <strong>{role.role}</strong>
        </div>
        <div>
          <span className="micro-label">EMPLOYMENT TYPE</span>
          <strong>{employmentType}</strong>
        </div>
        <div>
          <span className="micro-label">LOCATION</span>
          <strong>{entry.location}</strong>
        </div>
      </div>

      {role.responsibilities?.length > 0 && (
        <section className="experience-detail-section" aria-label="Responsibilities and contributions">
          <h5 className="subsection-label">RESPONSIBILITIES & CONTRIBUTIONS</h5>
          <ul className="responsibility-list">
            {role.responsibilities.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}
      {role.responsibilities?.length === 0 && (
        <p className="source-note experience-source-note">
          {role.sourceNote ?? 'No responsibilities were provided for this role.'}
        </p>
      )}
      {role.achievements?.length > 0 && (
        <section className="experience-detail-section" aria-label="Achievements">
          <h5 className="subsection-label">ACHIEVEMENTS</h5>
          <ul className="responsibility-list">
            {role.achievements.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}
      {role.technologies?.length > 0 && (
        <section className="experience-detail-section" aria-label="Technologies">
          <h5 className="subsection-label">TECHNOLOGIES</h5>
          <div className="role-tags">{role.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
        </section>
      )}
      {role.projects?.length > 0 && (
        <section className="experience-detail-section" aria-label="Project details">
          <h5 className="subsection-label">PROJECTS</h5>
          <p className="role-projects">{role.projects.join(', ')}</p>
        </section>
      )}
    </article>
  );
}

export default function Experience() {
  const [selected, setSelected] = useState({ entryIndex: 0, roleIndex: 0 });
  const selectedExperience = experienceRoles.find(({ entryIndex, roleIndex }) => (
    entryIndex === selected.entryIndex && roleIndex === selected.roleIndex
  )) ?? experienceRoles[0];

  return (
    <section id="career" className="content-section anchor-section career-section" aria-labelledby="career-title">
      <SectionHeading
        code="SECTION 03 // CHRONOLOGY & PEDIGREE"
        title="Career Progression"
        description="Select a professional experience to view its documented role details."
        id="career-title"
      />
      <div className="career-experience-layout">
        <div className="career-column">
          <h3 className="subsection-label">PROFESSIONAL EXPERIENCE</h3>
          <div className="experience-browser">
            <nav className="experience-navigation" aria-label="Professional experience">
              {experienceRoles.map(({ entry, role, entryIndex, roleIndex }) => {
                const isSelected = selected.entryIndex === entryIndex && selected.roleIndex === roleIndex;
                return (
                  <button
                    className={`experience-nav-button${isSelected ? ' is-selected' : ''}`}
                    key={`${entry.company}-${role.role}-${roleIndex}`}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelected({ entryIndex, roleIndex })}
                  >
                    <CompanyMark entry={entry} />
                    <span className="experience-nav-copy">
                      <strong>{entry.company}</strong>
                      <span>{role.role}</span>
                      <span className="timeline-date">{formatDuration(role.duration)}</span>
                    </span>
                  </button>
                );
              })}
            </nav>
            <ExperienceDetails entry={selectedExperience.entry} role={selectedExperience.role} />
          </div>
        </div>
      </div>
    </section>
  );
}

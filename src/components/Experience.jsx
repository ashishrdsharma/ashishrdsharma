import { useState } from 'react';
import { experience } from '../data/portfolio';
import './Experience.css';
import SectionHeading from './ui/SectionHeading';

const formatDuration = (duration) => duration.replace(' - ', ' – ');

function CompanyMark({ entry, loading = 'eager' }) {
  if (!entry.logo) {
    return <span className="company-mark company-mark-text" aria-hidden="true">{entry.company.split(/\s+/).map((word) => word[0]).slice(0, 2).join('')}</span>;
  }
  return <img className="company-mark" src={entry.logo} alt="" loading={loading} />;
}

function ExperienceRole({ role, index, idPrefix = 'experience', isExpanded, onToggle }) {
  const projectReferences = role.projectReferences ?? role.projects;
  const toggleId = `${idPrefix}-role-toggle-${index}`;
  const detailsId = `${idPrefix}-role-details-${index}`;

  return (
    <article className={`experience-role-card${isExpanded ? ' is-expanded' : ''}`}>
      <button
        className="experience-role-header"
        id={toggleId}
        type="button"
        aria-label={`Toggle ${role.role} details`}
        aria-expanded={isExpanded}
        aria-controls={detailsId}
        onClick={onToggle}
      >
        <span className="experience-role-heading">
          <span className="experience-role-position-row">
            <span className="section-code">POSITION {String(index + 1).padStart(2, '0')}</span>
            <span className="experience-role-date">
              {formatDuration(role.duration)}{role.durationLabel && ` · ${role.durationLabel}`}
            </span>
          </span>
          <span className="experience-role-name" role="heading" aria-level="5">{role.role}</span>
          <span className="experience-role-mode">
            <span className="experience-role-mode-label">WORK MODE:</span>
            {role.workMode ?? 'Not specified'}
          </span>
        </span>
        <span className="experience-role-indicator" aria-hidden="true">{isExpanded ? '−' : '+'}</span>
      </button>

      <div
        className="experience-role-content"
        id={detailsId}
        role="region"
        aria-labelledby={toggleId}
        aria-hidden={!isExpanded}
      >
        <div className="experience-role-content-inner">
          {role.description && <p className="experience-role-summary">{role.description}</p>}

          {role.responsibilities?.length > 0 && (
            <section className="experience-detail-section" aria-label="Responsibilities and contributions">
              <h6 className="subsection-label">RESPONSIBILITIES & CONTRIBUTIONS</h6>
              <ul className="responsibility-list">
                {role.responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          )}
          {role.responsibilities?.length === 0 && role.sourceNote && (
            <p className="source-note experience-source-note">{role.sourceNote}</p>
          )}
          {role.achievements?.length > 0 && (
            <section className="experience-detail-section" aria-label="Achievements">
              <h6 className="subsection-label">ACHIEVEMENTS</h6>
              <ul className="responsibility-list">
                {role.achievements.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          )}
          {role.technologies?.length > 0 && (
            <section className="experience-detail-section" aria-label="Technologies">
              <h6 className="subsection-label">TECHNOLOGIES</h6>
              <div className="role-tags">{role.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
            </section>
          )}
          {role.tools?.length > 0 && (
            <section className="experience-detail-section" aria-label="Tools and platforms">
              <h6 className="subsection-label">TOOLS & PLATFORMS</h6>
              <div className="role-tags">{role.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
            </section>
          )}
          {role.skills?.length > 0 && (
            <section className="experience-detail-section" aria-label="Skills">
              <h6 className="subsection-label">SKILLS</h6>
              <div className="role-tags">{role.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </section>
          )}
          {projectReferences?.length > 0 && (
            <section className="experience-detail-section" aria-label="Project references">
              <h6 className="subsection-label">PROJECT REFERENCES</h6>
              <div className="role-tags">{projectReferences.map((project) => <span key={project}>{project}</span>)}</div>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}

function ExperienceDetails({ entry, expandedRoleIndex, onRoleToggle }) {
  const isInternship = entry.category === 'internship';
  const companyDuration = entry.duration ?? entry.roles[0].duration;
  const employment = entry.employmentType
    ?? `${entry.roles[0].role.includes('(Freelancer)') ? 'Freelance' : 'Type not specified'} · ${formatDuration(companyDuration)}`;

  return (
    <article className="experience-detail-card" aria-live="polite">
      <header className="experience-detail-header">
        <div className="experience-company-heading">
          <CompanyMark entry={entry} loading="eager" />
          <div>
            <span className="section-code">{isInternship ? 'INTERNSHIP RECORD' : 'EMPLOYMENT RECORD'}</span>
            <h4>{entry.company}</h4>
            {entry.linkedin && (
              <a className="company-profile-link" href={entry.linkedin} target="_blank" rel="noopener noreferrer">
                Company LinkedIn <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
        <span className="experience-duration">{formatDuration(companyDuration)}</span>
      </header>

      <div className="experience-facts">
        <div>
          <span className="micro-label">{isInternship ? 'CATEGORY' : 'EMPLOYMENT'}</span>
          <strong>{employment}</strong>
        </div>
        <div>
          <span className="micro-label">LOCATION</span>
          <strong>{entry.location}</strong>
        </div>
      </div>

      <div className="experience-positions">
        {entry.roles.map((role, index) => (
          <ExperienceRole
            key={`${entry.company}-${role.role}`}
            role={role}
            index={index}
            idPrefix={isInternship ? 'internship' : 'experience'}
            isExpanded={expandedRoleIndex === index}
            onToggle={() => onRoleToggle(index)}
          />
        ))}
      </div>
    </article>
  );
}

function getEmploymentCategory(entry) {
  if (entry.category === 'internship') return 'Internship';
  if (entry.employmentType?.startsWith('Full-time')) return 'Full-time';
  if (entry.roles[0]?.role.includes('(Freelancer)')) return 'Freelance';
  return 'Employment';
}

const regularExperience = experience.filter((entry) => entry.category !== 'internship');
const internshipExperience = experience.filter((entry) => entry.category === 'internship');
const orderedExperience = [...regularExperience, ...internshipExperience];

function ExperienceNavGroup({ label, entries, selectedCompany, onSelect, isInternshipGroup = false }) {
  return (
    <div className={`experience-nav-group${isInternshipGroup ? ' is-internship-group' : ''}`}>
      <div className="experience-nav-group-label">{label}</div>
      {entries.map((entry) => {
        const isSelected = selectedCompany === entry.company;
        const isInternship = entry.category === 'internship';
        const categoryLabel = getEmploymentCategory(entry);
        const companyDuration = entry.employmentType
          ?? formatDuration(entry.duration ?? entry.roles[0].duration);
        const roleNames = entry.roles.map((role) => role.role).join(' · ');

        return (
          <button
            className={`experience-nav-button${isSelected ? ' is-selected' : ''}${isInternship ? ' is-internship' : ''}`}
            key={entry.company}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(entry.company)}
          >
            <CompanyMark entry={entry} />
            <span className="experience-nav-copy">
              <span className="experience-nav-title-row">
                <strong>{entry.company}</strong>
                <span className={`experience-category-tag${isInternship ? ' is-internship' : ''}`}>
                  {categoryLabel}
                </span>
              </span>
              <span className="experience-nav-roles">{roleNames}</span>
              <span className="experience-nav-location">{entry.location}</span>
              <span className="timeline-date">{companyDuration}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function Experience() {
  const [selectedCompany, setSelectedCompany] = useState(orderedExperience[0]?.company);
  const [expandedRoleIndex, setExpandedRoleIndex] = useState(0);
  const selectedExperience = orderedExperience.find((entry) => entry.company === selectedCompany) ?? orderedExperience[0];

  const handleSelectCompany = (company) => {
    setSelectedCompany(company);
    setExpandedRoleIndex(0);
  };

  return (
    <section id="career" className="content-section anchor-section career-section" aria-labelledby="career-title">
      <SectionHeading
        code="SECTION 02 // CHRONOLOGY & PEDIGREE"
        title="Career Progression and Internship"
        description="Select a professional experience or internship entry to view its documented role details."
        id="career-title"
      />
      <div className="career-experience-layout">
        <div className="career-column">
          <h3 className="subsection-label">PROFESSIONAL EXPERIENCE</h3>
          <div className="experience-browser">
            <aside className="experience-sidebar" aria-label="Professional experience and internship list">
              <nav className="experience-navigation" aria-label="Professional experience and internship">
                <ExperienceNavGroup
                  label="EMPLOYMENT"
                  entries={regularExperience}
                  selectedCompany={selectedCompany}
                  onSelect={handleSelectCompany}
                />
                {internshipExperience.length > 0 && (
                  <ExperienceNavGroup
                    label="INTERNSHIP"
                    entries={internshipExperience}
                    selectedCompany={selectedCompany}
                    onSelect={handleSelectCompany}
                    isInternshipGroup
                  />
                )}
              </nav>
            </aside>
            <ExperienceDetails
              entry={selectedExperience}
              expandedRoleIndex={expandedRoleIndex}
              onRoleToggle={(index) => setExpandedRoleIndex((current) => current === index ? null : index)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

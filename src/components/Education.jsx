import { certifications, education, industries, projectManagement } from '../data/portfolio';
import './Education.css';
import SectionHeading from './ui/SectionHeading';

export default function Education() {
  return (
    <section id="academic-profile" className="content-section academic-profile-section" aria-labelledby="academic-profile-title">
      <SectionHeading
        code="SECTION 04 // ACADEMIC / INDUSTRY / DELIVERY"
        title="Academic Pedigree, Industry Experience & Project Delivery"
        id="academic-profile-title"
      />
      <div className="academic-profile-grid">
        <div className="academic-column">
          <section className="academic-block">
            <h3 className="subsection-label">ACADEMIC PEDIGREE</h3>
            <article className="education-card">
              {education.logo ? (
                <img
                  className="academic-logo"
                  src={education.logo}
                  alt="Veer Bahadur Singh Purvanchal University logo"
                  width="52"
                  height="52"
                  loading="eager"
                />
              ) : (
                <span className="academic-marker" aria-hidden="true">BCA</span>
              )}
              <div><span className="timeline-date">{education.duration.replace(' - ', ' – ')}</span><h4>{education.degree}</h4><p>{education.institution}</p></div>
            </article>
            <div className="certification-list">
              {certifications.map((certification, index) => (
                <article className="certification-card" key={certification.name}>
                  <span className="item-code">CERT / 0{index + 1}</span>
                  <h4>{certification.name}</h4>
                  <p>{certification.description}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
        <div className="academic-profile-secondary">
          <section className="academic-block industry-block">
            <h3 className="subsection-label">INDUSTRY EXPERIENCE</h3>
            <p className="industry-intro">Industry sectors covered across professional experience and projects. These sectors are not assigned to individual employers.</p>
            <div className="industry-list">
              {industries.map((group) => (
                <div className="industry-row" key={group.category}>
                  <h4>{group.category}</h4>
                  <ul>{group.sectors.map((sector) => <li key={sector}>{sector}</li>)}</ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      <section className="academic-block delivery-block">
        <h3 className="subsection-label">PROJECT DELIVERY</h3>
        <ul className="delivery-list">{projectManagement.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
    </section>
  );
}

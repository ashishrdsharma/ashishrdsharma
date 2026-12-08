import {
  certifications,
  competencies,
  education,
  experience,
  profile,
  projectManagement,
} from '../data/portfolio';

export default function ResumePrint() {
  return (
    <article className="print-resume" aria-label="Print-friendly resume">
      <header className="print-resume-header">
        <h1>{profile.name}</h1>
        <p className="print-designation">{profile.designation}</p>
        <p>{profile.location} · {profile.email} · {profile.phone}</p>
        <p>{profile.linkedin}</p>
      </header>
      <section><h2>Professional Summary</h2><p>{profile.summary}</p></section>
      <section>
        <h2>Areas of Expertise</h2>
        <div className="print-skills">{competencies.map((group) => <p key={group.number}><strong>{group.title}:</strong> {group.skills.join(', ')}.</p>)}</div>
      </section>
      <section>
        <h2>Professional Experience</h2>
        <div className="print-experience">
          {experience.map((entry) => (
            <article className="print-job" key={entry.company}>
              <h3>{entry.company} <span>· {entry.location}</span></h3>
              {entry.roles.map((role) => (
                <div className="print-role" key={`${entry.company}-${role.role}`}>
                  <p><strong>{role.role}</strong> <span>· {role.duration}</span></p>
                  {role.responsibilities?.length > 0 && <ul>{role.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>}
                  {role.technologies?.length > 0 && <p><strong>Technologies:</strong> {role.technologies.join(', ')}</p>}
                </div>
              ))}
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2>Education & Certifications</h2>
        <p><strong>{education.degree}</strong> · {education.institution} · {education.duration}</p>
        {certifications.map((certification) => <p key={certification.name}><strong>{certification.name}:</strong> {certification.description}</p>)}
      </section>
      <section><h2>Project Management</h2><ul>{projectManagement.map((item) => <li key={item}>{item}</li>)}</ul></section>
    </article>
  );
}

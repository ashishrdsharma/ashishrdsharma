import { competencies, valueProposition } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="value-proposition" className="content-section value-section" aria-label="Value proposition and competencies">
      <div className="value-column">
        <h2 className="subsection-label">PROFESSIONAL VALUE PROPOSITION</h2>
        <ol className="value-list">
          {valueProposition.map((item) => (
            <li className="value-entry" key={item.number}>
              <span className="value-number">{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.description}</p></div>
            </li>
          ))}
        </ol>
      </div>
      <div className="competencies-column">
        <h2 className="subsection-label">PROFESSIONAL COMPETENCIES MATRIX</h2>
        <div className="competency-grid">
          {competencies.map((group) => (
            <article className="competency-card" key={group.number}>
              <span className="item-code">{group.number}</span>
              <h3>{group.title}</h3>
              <p className="competency-description">{group.description}</p>
              <ul className="skill-list">
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

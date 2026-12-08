import { industries } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';

export default function Industries() {
  return (
    <section id="industries" className="content-section anchor-section" aria-labelledby="industries-title">
      <SectionHeading
        code="SECTION 04 // SECTOR EXPERIENCE"
        title="Industry experience"
        description="Industry areas represented across the supplied project and experience brief. These categories are not assigned to specific employers."
        id="industries-title"
      />

      <div className="industry-grid">
        {industries.map((group, index) => (
          <article className="industry-card" key={group.category}>
            <span className="item-code">IND / {String(index + 1).padStart(2, '0')}</span>
            <h3>{group.category}</h3>
            <ul>
              {group.sectors.map((sector) => <li key={sector}>{sector}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

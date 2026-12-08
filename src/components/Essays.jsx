import { essayDraftTopics, profile } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';

export default function Essays() {
  return (
    <section id="essays" className="content-section anchor-section essays-section" aria-labelledby="essays-title">
      <div className="essays-heading-row">
        <SectionHeading
          code="SECTION 04 // THOUGHT LEADERSHIP"
          title="Published Essays & Articles"
          description="No published article links were supplied. These clearly marked topic placeholders are not published essays."
          id="essays-title"
        />
        <a className="button button-secondary linkedin-activity" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn Profile <span aria-hidden="true">↗</span></a>
      </div>
      <div className="essay-grid">
        {essayDraftTopics.map((essay) => (
          <article className="essay-card" key={essay.title}>
            <div className="essay-meta"><span>{essay.category}</span><span>NO PUBLICATION DATE</span></div>
            <h3>{essay.title}</h3>
            <p>{essay.description}</p>
            <div className="essay-placeholder"><span className="micro-label">PUBLICATION STATUS</span><strong>Unpublished topic placeholder</strong></div>
            <div className="essay-actions"><span className="source-note">No article URL supplied</span><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn Profile ↗</a></div>
          </article>
        ))}
      </div>
    </section>
  );
}

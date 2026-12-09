import { profile } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';

export default function Contact() {
  return (
    <section id="contact" className="content-section contact-section anchor-section" aria-labelledby="contact-title">
      <SectionHeading
        code="CONTACT // NEW DELHI, INDIA"
        title="Professional enquiries"
        description="For SEO, frontend development, or project discussions, use the contact details below."
        id="contact-title"
      />
      <div className="contact-grid">
        <a className="contact-item" href={`mailto:${profile.email}`}>
          <span className="micro-label">EMAIL</span>
          <span>{profile.email}</span>
          <span aria-hidden="true">↗</span>
        </a>
        <a className="contact-item" href={profile.phoneLink}>
          <span className="micro-label">PHONE</span>
          <span>{profile.phone}</span>
          <span aria-hidden="true">↗</span>
        </a>
        <a className="contact-item" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          <span className="micro-label">LINKEDIN</span>
          <span>linkedin.com/in/ashishrdsharma</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="contact-actions">
        <a className="button button-primary" href={profile.resume} download="Ashish-Sharma-Resume.pdf">Download CV</a>
        <a className="button button-secondary" href={profile.resume} target="_blank" rel="noopener noreferrer">Print CV</a>
      </div>
    </section>
  );
}

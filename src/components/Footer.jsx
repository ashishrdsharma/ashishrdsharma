import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-identity"><a className="footer-brand" href="#top">Ashish Sharma <span>SEO Specialist · Frontend Development</span></a><span>{profile.location}, India</span></div>
      <nav className="footer-links" aria-label="Contact and resume links">
        <a href={`mailto:${profile.email}`}>Email</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href={profile.resume} download="Ashish-Sharma-Resume.pdf">Download CV ↓</a>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer">Print CV</a>
      </nav>
    </footer>
  );
}

import { useState } from 'react';
import { capabilities, experience, metrics, profile } from '../data/portfolio';
import './Hero.css';

export default function Hero() {
  const [activeCapability, setActiveCapability] = useState(capabilities[0]);
  const activeCapabilityIndex = capabilities.findIndex((capability) => capability.number === activeCapability.number);

  return (
    <section id="blueprint" className="hero-section anchor-section" aria-labelledby="hero-title">
      <aside className="identity-panel" aria-label="Professional identity and contact">
        <div className="portrait-frame">
          <img src="/profile-img.png" alt="Portrait of Ashish Sharma" width="520" height="520" />
        </div>
        <span className="identity-tag"><span aria-hidden="true">●</span> SEO & DIGITAL EXPERIENCE</span>
        <h2>{profile.name}</h2>
        <p className="identity-designation">{profile.designation}</p>
        <p className="identity-location">ARD Web Solution · Remote</p>
        <p className="identity-location">{profile.location}, India</p>
        <div className="identity-links">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn Profile <span aria-hidden="true">↗</span></a>
          <a href={`mailto:${profile.email}`}>Email · {profile.email} <span aria-hidden="true">↗</span></a>
          <a href={profile.phoneLink}>Call · {profile.phone} <span aria-hidden="true">↗</span></a>
          <a href={`https://wa.me/${profile.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
        <div className="tenure-pedigree">
          <span className="micro-label">TENURE & PEDIGREE</span>
          <div className="company-logo-strip" aria-label="Companies in documented professional experience">
            {experience.filter((entry) => entry.logo).map((entry) => (
              <span className="company-logo-frame" key={entry.company} title={entry.company}>
                <img src={entry.logo} alt={entry.company} width="42" height="36" />
              </span>
            ))}
          </div>
        </div>
      </aside>

      <div className="hero-editorial">
        <p className="eyebrow">SEO · TECHNICAL SEO · ORGANIC GROWTH</p>
        <h1 id="hero-title">Technical SEO and frontend development.</h1>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore Case Dossiers <span aria-hidden="true">↓</span></a>
          <a className="button button-secondary" href="#essays">Published Essays <span className="essay-count">(0)</span></a>
        </div>
        <div className="metric-list" aria-label="Portfolio reference counts">
          {metrics.map((metric) => (
            <div className="metric-row" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </div>

      <aside className="system-panel" aria-label="Interactive expertise map">
        <div className="system-heading">
          <h2>SEARCH & DEVELOPMENT MAP</h2>
          <span>CAPABILITY {String(activeCapabilityIndex + 1).padStart(2, '0')} // {String(capabilities.length).padStart(2, '0')}</span>
        </div>
        <p className="system-intro">SELECT AN AREA OF PRACTICE</p>
        <div className="system-selector" aria-label="Select a capability">
          {capabilities.map((capability, index) => (
            <button
              className={`system-option${activeCapability.number === capability.number ? ' is-selected' : ''}`}
              key={capability.number}
              type="button"
              aria-pressed={activeCapability.number === capability.number}
              onClick={() => setActiveCapability(capability)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>{capability.title}
            </button>
          ))}
        </div>
        <div className="system-schematic" aria-live="polite">
          <div className="schematic-line" aria-hidden="true" />
          <div className="schematic-node node-input">
            <span>INPUTS / PRACTICE AREA</span>
            <strong>{activeCapability.title}</strong>
          </div>
          <div className="schematic-node node-process">
            <span>RELEVANT SKILLS & TOOLS</span>
            <strong>{activeCapability.tags.join(' · ')}</strong>
          </div>
          <div className="schematic-node node-output">
            <span>DOCUMENTED SCOPE</span>
            <strong>{activeCapability.description}</strong>
          </div>
        </div>
        <div className="system-note">
          <span className="micro-label">SOURCE NOTE</span>
          <p>{activeCapability.sourceNote}</p>
        </div>
      </aside>
    </section>
  );
}

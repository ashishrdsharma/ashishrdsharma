import { useState } from 'react';
import { capabilities } from '../data/portfolio';
import './About.css';
import SectionHeading from './ui/SectionHeading';

const ICONS = ['⌕', '↗', '⌘', '◇'];

export default function About() {
  const [activeCapability, setActiveCapability] = useState(capabilities[0]);
  const activeCapabilityIndex = capabilities.findIndex((capability) => capability.number === activeCapability.number);

  return (
    <section id="operating-model" className="content-section framework-section" aria-labelledby="capabilities-title">
      <SectionHeading
        code="SECTION 01 // OPERATING MODEL"
        title="SEO Strategy & Frontend Capabilities"
        description="Four areas of practice spanning search optimization, analytics, frontend development, and project delivery."
        id="capabilities-title"
      />
      <div className="capability-grid">
        {capabilities.map((item, index) => (
          <article className="capability-card" key={item.number}>
            <div className="capability-card-top"><span className="item-code">{item.number}</span><span className="capability-icon" aria-hidden="true">{ICONS[index]}</span></div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <ul className="inline-tags" aria-label={`${item.title} areas`}>
              {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </article>
        ))}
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

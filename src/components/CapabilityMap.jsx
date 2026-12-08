import { useState } from 'react';
import { capabilities } from '../data/portfolio';
import './CapabilityMap.css';

export default function CapabilityMap() {
  const [activeCapability, setActiveCapability] = useState(capabilities[0]);
  const activeCapabilityIndex = capabilities.findIndex((capability) => capability.number === activeCapability.number);

  return (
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
            <span className="system-option-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="system-option-label">{capability.title}</span>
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
  );
}

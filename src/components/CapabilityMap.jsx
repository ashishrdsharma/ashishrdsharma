import { useState } from 'react';
import { schematicCapabilities } from '../data/portfolio';
import './CapabilityMap.css';

export default function CapabilityMap() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCapability = schematicCapabilities[activeIndex] ?? schematicCapabilities[0];

  return (
    <aside className="system-panel" aria-label="Search and development capability map">
      <div className="system-heading">
        <h2>SEARCH &amp; DEVELOPMENT MAP</h2>
        <span>{activeCapability.circuitCode}</span>
      </div>

      <div className="system-selector" role="group" aria-label="Select a capability">
        {schematicCapabilities.map((capability, index) => {
          const isSelected = activeIndex === index;
          return (
            <button
              className={`system-option${isSelected ? ' is-selected' : ''}`}
              key={capability.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveIndex(index)}
            >
              <span className="system-option-number">{capability.number}</span>
              <span className="system-option-label">{capability.title}</span>
            </button>
          );
        })}
      </div>

      <div className="system-schematic" key={`schematic-${activeCapability.id}`} aria-live="polite" aria-atomic="true">
        <div className="schematic-top-row">
          <div className="schematic-box is-tier1">
            <span className="schematic-box-label">{activeCapability.tier1.label}</span>
            <strong>{activeCapability.tier1.value}</strong>
          </div>
          <div className="schematic-box is-constraint">
            <span className="schematic-box-label">{activeCapability.constraint.label}</span>
            <strong>{activeCapability.constraint.value}</strong>
          </div>
        </div>

        <div className="schematic-branch" aria-hidden="true">
          <div className="schematic-elbow-row">
            <span className="schematic-elbow-left" />
            <span className="schematic-elbow-right" />
          </div>
          <span className="schematic-stem" />
        </div>

        <div className="schematic-box is-tier2">
          <div className="schematic-box-copy">
            <span className="schematic-box-label">{activeCapability.tier2.label}</span>
            <strong>{activeCapability.tier2.value}</strong>
          </div>
          <span className="schematic-indicator-dot" aria-hidden="true" />
        </div>

        <div className="schematic-stem is-lower" aria-hidden="true" />

        <div className="schematic-box is-tier3">
          <span className="schematic-box-label">{activeCapability.tier3.label}</span>
          <strong>{activeCapability.tier3.value}</strong>
        </div>
      </div>

      <div className="scope-section" aria-label="Scope parameters">
        <div className="scope-selector" role="group" aria-label="Select a scope parameter">
          {schematicCapabilities.map((capability, index) => {
            const isSelected = activeIndex === index;
            return (
              <button
                className={`scope-option${isSelected ? ' is-selected' : ''}`}
                key={capability.constraint.label}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveIndex(index)}
              >
                <span className="scope-option-head">
                  <span className="scope-option-number">{capability.constraint.number}</span>
                  <span className="scope-option-label">{capability.constraint.label}</span>
                </span>
                <span className="scope-option-value">{capability.constraint.value}</span>
              </button>
            );
          })}
        </div>

        <div className="scope-detail" key={`scope-${activeCapability.id}`} aria-live="polite" aria-atomic="true">
          <div className="scope-detail-header">
            <span className="micro-label">
              {activeCapability.constraint.number} // {activeCapability.constraint.label}
            </span>
            <strong>{activeCapability.constraint.value}</strong>
          </div>
          <p>{activeCapability.constraint.detail}</p>
          <ul className="scope-deliverables" aria-label={`${activeCapability.constraint.label} deliverables`}>
            {activeCapability.constraint.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="system-note" key={`note-${activeCapability.id}`} aria-live="polite">
        <span className="micro-label">SOURCE NOTE</span>
        <p>{activeCapability.sourceNote}</p>
      </div>
    </aside>
  );
}

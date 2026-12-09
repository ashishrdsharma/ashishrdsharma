import { useState } from 'react';
import { schematicCapabilities } from '../data/portfolio';
import './CapabilityMap.css';

export default function CapabilityMap() {
  const [selectedCapability, setSelectedCapability] = useState(0);
  const [selectedNode, setSelectedNode] = useState(schematicCapabilities[0].defaultNode);

  const activeCapability = schematicCapabilities[selectedCapability] ?? schematicCapabilities[0];
  const activeNode = activeCapability.nodes[selectedNode] ?? activeCapability.nodes.constraint;

  const handleCapabilitySelect = (index) => {
    setSelectedCapability(index);
    setSelectedNode(schematicCapabilities[index]?.defaultNode ?? 'constraint');
  };

  const handleNodeSelect = (nodeKey) => {
    setSelectedNode(nodeKey);
  };

  return (
    <aside className="system-panel" aria-label="Search and development capability map">
      <div className="system-heading">
        <h2>SEARCH &amp; DEVELOPMENT MAP</h2>
        <span>{activeCapability.circuitCode}</span>
      </div>

      <div className="system-selector" role="group" aria-label="Main capabilities">
        {schematicCapabilities.map((capability, index) => {
          const isSelected = selectedCapability === index;
          return (
            <button
              className={`system-option${isSelected ? ' is-selected' : ''}`}
              key={capability.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleCapabilitySelect(index)}
            >
              <span className="system-option-number">{capability.number}</span>
              <span className="system-option-label">{capability.title}</span>
            </button>
          );
        })}
      </div>

      <div className="system-schematic" key={`schematic-${activeCapability.id}`}>
        <div className="schematic-top-row">
          <button
            className={`schematic-box is-tier1${selectedNode === 'tier1' ? ' is-active' : ''}`}
            type="button"
            aria-pressed={selectedNode === 'tier1'}
            aria-controls="scope-detail-panel"
            onClick={() => handleNodeSelect('tier1')}
          >
            <span className="schematic-box-label">{activeCapability.nodes.tier1.label}</span>
            <strong>{activeCapability.nodes.tier1.value}</strong>
          </button>
          <button
            className={`schematic-box is-constraint${selectedNode === 'constraint' ? ' is-active' : ''}`}
            type="button"
            aria-pressed={selectedNode === 'constraint'}
            aria-controls="scope-detail-panel"
            onClick={() => handleNodeSelect('constraint')}
          >
            <span className="schematic-box-label">{activeCapability.nodes.constraint.label}</span>
            <strong>{activeCapability.nodes.constraint.value}</strong>
          </button>
        </div>

        <div className="schematic-branch" aria-hidden="true">
          <div className="schematic-elbow-row">
            <span className="schematic-elbow-left" />
            <span className="schematic-elbow-right" />
          </div>
          <span className="schematic-stem" />
        </div>

        <button
          className={`schematic-box is-tier2${selectedNode === 'tier2' ? ' is-active' : ''}`}
          type="button"
          aria-pressed={selectedNode === 'tier2'}
          aria-controls="scope-detail-panel"
          onClick={() => handleNodeSelect('tier2')}
        >
          <span className="schematic-box-copy">
            <span className="schematic-box-label">{activeCapability.nodes.tier2.label}</span>
            <strong>{activeCapability.nodes.tier2.value}</strong>
          </span>
          <span className="schematic-indicator-dot" aria-hidden="true" />
        </button>

        <div className="schematic-stem is-lower" aria-hidden="true" />

        <button
          className={`schematic-box is-tier3${selectedNode === 'tier3' ? ' is-active' : ''}`}
          type="button"
          aria-pressed={selectedNode === 'tier3'}
          aria-controls="scope-detail-panel"
          onClick={() => handleNodeSelect('tier3')}
        >
          <span className="schematic-box-label">{activeCapability.nodes.tier3.label}</span>
          <strong>{activeCapability.nodes.tier3.value}</strong>
        </button>
      </div>

      <div
        className="scope-detail"
        id="scope-detail-panel"
        key={`detail-${activeCapability.id}-${selectedNode}`}
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="scope-detail-header">
          <span className="micro-label">{activeNode.detailCode}</span>
          <strong>{activeNode.value}</strong>
        </div>
        <p>{activeNode.summary}</p>
        <ul className="scope-bullets" aria-label={`${activeNode.label} focus areas`}>
          {activeNode.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="system-note" key={`note-${activeCapability.id}-${selectedNode}`} aria-live="polite">
        <span className="micro-label">SOURCE NOTE</span>
        <p>{activeNode.sourceNote}</p>
      </div>
    </aside>
  );
}

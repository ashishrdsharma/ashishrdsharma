import { capabilities } from '../data/portfolio';
import CapabilityMap from './CapabilityMap';
import './About.css';
import SectionHeading from './ui/SectionHeading';

const ICONS = ['⌕', '↗', '⌘', '◇'];

export default function About() {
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
      <CapabilityMap />
    </section>
  );
}

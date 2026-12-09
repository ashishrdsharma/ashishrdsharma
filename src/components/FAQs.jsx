import { useState } from 'react';
import { faqs, profile } from '../data/portfolio';
import './FAQs.css';

export default function FAQs() {
  const [openIndices, setOpenIndices] = useState(() => new Set([0]));

  const toggleItem = (index) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section id="faqs" className="content-section anchor-section faqs-section" aria-labelledby="faqs-title">
      <div className="faqs-layout">
        <aside className="faqs-sidebar" aria-label="FAQs introduction">
          <h2 id="faqs-title">FAQs</h2>
          <p className="faqs-intro">
            Answers to common questions about professional experience, technical SEO, frontend and full-stack development, website architecture, modern web technologies, UI/UX implementation, ERP and Oracle D2K, AI-powered platforms, delivered projects, technical problem-solving, development workflows, and professional collaboration opportunities.
          </p>
          <div className="faqs-sidebar-meta">
            <div>
              <span className="micro-label">TOPICS COVERED</span>
              <strong>{String(faqs.length).padStart(2, '0')} Questions</strong>
            </div>
            <a className="faqs-contact-link" href={`mailto:${profile.email}`}>
              Ask a Question <span aria-hidden="true">↗</span>
            </a>
          </div>
        </aside>

        <div className="faqs-accordion" role="list" aria-label="Frequently asked questions">
          {faqs.map((item, index) => {
            const isOpen = openIndices.has(index);
            const buttonId = `faq-toggle-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.question} role="listitem">
                <h3 className="faq-question-heading">
                  <button
                    className="faq-trigger"
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                  >
                    <span className="faq-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <span className="faq-question-text">{item.question}</span>
                    <span className="faq-indicator" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                </h3>
                <div
                  className="faq-answer-panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

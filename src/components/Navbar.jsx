import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { id: 'operating-model', number: '01', label: 'Operating Model' },
  { id: 'value-proposition', number: '02', label: 'Value Proposition' },
  { id: 'career', number: '03', label: 'Career Progression' },
  { id: 'projects', number: '04', label: 'Case Dossiers' },
  { id: 'academic-profile', number: '05', label: 'Academic Profile' },
  { id: 'essays', number: '06', label: 'Essays' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('operating-model');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-16% 0px -70% 0px', threshold: [0, 0.15, 0.35, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="title-rail">
      <div className="header-inner">
        <a className="brand-lockup" href="#top" onClick={closeMenu} aria-label="Ashish Sharma, back to top">
          <span className="brand-name">ASHISH SHARMA</span>
          <span className="brand-divider" aria-hidden="true">/</span>
          <span className="brand-discipline">SEO SPECIALIST</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span className="menu-toggle-mark" aria-hidden="true">{menuOpen ? '−' : '+'}</span>
        </button>

        <nav id="primary-navigation" className={`primary-navigation${menuOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
          {NAV_ITEMS.map(({ id, number, label }) => (
            <a
              className={`nav-link${activeSection === id ? ' is-active' : ''}`}
              href={`#${id}`}
              key={id}
              aria-current={activeSection === id ? 'location' : undefined}
              onClick={closeMenu}
            >
              <span className="nav-number">{number}</span>
              <span>{label}</span>
            </a>
          ))}
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
            <span aria-hidden="true">{theme === 'light' ? '☼' : '◐'}</span> {theme === 'light' ? 'Slate' : 'Light'}
          </button>
          <button className="print-link print-button" type="button" onClick={() => window.print()}>
            <span aria-hidden="true">▤</span> Print CV
          </button>
        </nav>
      </div>
    </header>
  );
}

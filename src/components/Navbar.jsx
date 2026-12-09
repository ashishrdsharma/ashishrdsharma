import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'blueprint', number: '01', label: 'Blueprint' },
  { id: 'career', number: '02', label: 'Career & Internship' },
  { id: 'projects', number: '03', label: 'Case Dossiers' },
  { id: 'academic-profile', number: '04', label: 'Academics' },
  { id: 'essays', number: '05', label: 'Essays' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('blueprint');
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

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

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
          <div className="nav-links-group">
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
          </div>

          <div className="nav-utilities">
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
              <span aria-hidden="true">{theme === 'light' ? '☼' : '◐'}</span>
              <span>{theme === 'light' ? 'Slate' : 'Light'}</span>
            </button>
            <a
              className="print-link print-button"
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              <span aria-hidden="true">▤</span>
              <span>Print CV</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

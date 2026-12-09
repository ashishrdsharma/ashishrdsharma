import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const NAV_IDS = ['blueprint', 'career', 'projects', 'academic-profile', 'essays'];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('blueprint');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_IDS.map((id) => document.getElementById(id)).filter(Boolean);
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
          <div className="nav-rows">
            <div className="nav-row nav-row-top">
              <a
                className={`nav-link${activeSection === 'blueprint' ? ' is-active' : ''}`}
                href="#blueprint"
                aria-current={activeSection === 'blueprint' ? 'location' : undefined}
                onClick={closeMenu}
              >
                <span className="nav-number">01</span>
                <span>Blueprint</span>
              </a>
              <span className="nav-sep" aria-hidden="true">|</span>
              <a
                className={`nav-link nav-link-career${activeSection === 'career' ? ' is-active' : ''}`}
                href="#career"
                aria-current={activeSection === 'career' ? 'location' : undefined}
                onClick={closeMenu}
              >
                <span className="nav-number">02</span>
                <span className="nav-career-stack">
                  <span>Career &amp;</span>
                  <span>Internship</span>
                </span>
              </a>
            </div>
            <div className="nav-row nav-row-bottom">
              <a
                className={`nav-link${activeSection === 'projects' ? ' is-active' : ''}`}
                href="#projects"
                aria-current={activeSection === 'projects' ? 'location' : undefined}
                onClick={closeMenu}
              >
                <span className="nav-number">03</span>
                <span>Case Dossiers</span>
              </a>
              <span className="nav-sep" aria-hidden="true">|</span>
              <a
                className={`nav-link${activeSection === 'academic-profile' ? ' is-active' : ''}`}
                href="#academic-profile"
                aria-current={activeSection === 'academic-profile' ? 'location' : undefined}
                onClick={closeMenu}
              >
                <span className="nav-number">04</span>
                <span>Academics</span>
              </a>
              <span className="nav-sep" aria-hidden="true">|</span>
              <a
                className={`nav-link${activeSection === 'essays' ? ' is-active' : ''}`}
                href="#essays"
                aria-current={activeSection === 'essays' ? 'location' : undefined}
                onClick={closeMenu}
              >
                <span className="nav-number">05</span>
                <span>Essays</span>
              </a>
            </div>
          </div>

          <div className="nav-utilities">
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
              <span aria-hidden="true">{theme === 'light' ? '☼' : '◐'}</span> {theme === 'light' ? 'Slate' : 'Light'}
            </button>
            <button className="print-link print-button" type="button" onClick={() => { closeMenu(); window.print(); }}>
              <span aria-hidden="true">▤</span> Print CV
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

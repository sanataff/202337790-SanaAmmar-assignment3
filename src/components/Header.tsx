import { useEffect, useState } from 'react';
import { DrawablyButton, DrawablyToggle, DrawablyUnderline } from 'drawably/react';
import AudienceSwitcher from './AudienceSwitcher';
import { useTheme } from '../hooks/useTheme';
import { scrollToId } from '../lib/scroll';
import type { VisitorType } from '../data/visitorTypes';
import MaskedText from './MaskedText';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Work' },
  { id: 'reading', label: 'Reading' },
  { id: 'stack', label: 'Toolkit' },
  { id: 'contact', label: 'Contact' },
];

/** Time-of-day greeting, refreshed while the page stays open. */
function greetingFor(date: Date): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

type HeaderProps = {
  visitorType: VisitorType;
  onVisitorTypeChange: (value: VisitorType) => void;
};

export default function Header({ visitorType, onVisitorTypeChange }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [greeting, setGreeting] = useState(() => greetingFor(new Date()));
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setGreeting(greetingFor(new Date())), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="intro" id="top">
      <nav className="topbar" aria-label="Primary">
        <a className="topbar__name" href="#top">
         Sana Ammar
        </a>

        <DrawablyButton
          className={`topbar__menu${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="topbar__menu-icon" aria-hidden="true">
            <span className="topbar__menu-line topbar__menu-line--top" />
            <span className="topbar__menu-line topbar__menu-line--middle" />
            <span className="topbar__menu-line topbar__menu-line--bottom" />
          </span>
        </DrawablyButton>

        <ul
          className={`nav-links${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation-links"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && menuOpen) {
              setMenuOpen(false);
              event.currentTarget.parentElement
                ?.querySelector<HTMLButtonElement>('.topbar__menu')
                ?.focus();
            }
          }}
        >
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} onClick={() => setMenuOpen(false)}>
                <DrawablyUnderline>{section.label}</DrawablyUnderline>
              </a>
            </li>
          ))}
        </ul>

        <label className="theme-switch">
          <DrawablyToggle checked={theme === 'dark'} onChange={toggleTheme} />
          <span className="theme-switch__label">Dark mode</span>
        </label>
      </nav>

      <div className="hero">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="pulse" aria-hidden="true" />
            {greeting} — available for work
          </p>

          <h1 className="hero__title">
            <MaskedText>I am </MaskedText>
            <MaskedText delay={90}>
              Sana Ammar.
            </MaskedText>
          </h1>

          <p className="hero__lede">
           a designer, researcher and software builder. I care
            about making technology feel thoughtful, useful and easy to understand.
            <span className="caret" aria-hidden="true" />
          </p>

          <div className="hero__actions">
            <DrawablyButton onClick={() => scrollToId('projects')}>View work</DrawablyButton>
            <DrawablyButton variant="solid" onClick={() => scrollToId('contact')}>
              Get in touch
            </DrawablyButton>
          </div>
        </div>

        <AudienceSwitcher value={visitorType} onChange={onVisitorTypeChange} />
      </div>
    </header>
  );
}

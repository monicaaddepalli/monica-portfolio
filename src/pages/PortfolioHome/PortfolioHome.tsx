import { useLayoutEffect, useState } from 'react';
import { applyTheme, getInitialTheme, toggleTheme, type Theme } from '../../lib/theme';
import styles from './PortfolioHome.module.css';

const navLinks = [
  {
    label: 'resume',
    href: 'https://www.monicaaddepalli.com/assets/monica-addepalli-resume.pdf?v=20260905-1',
    external: true,
  },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/monica-addepalli', external: true },
  { label: 'mail', href: 'mailto:monicaaddepalli@gmail.com', external: false },
  { label: 'phone', href: 'https://wa.me/919986892130?text=Hey%20there%21', external: true },
];

const experience = `~/experience
└─> medibuddy/
    ├── associate product designer
    │   └── jun 2025 – sep 2026 · 1 yr 4 mos
    └── product designer, internship
        └── dec 2024 – may 2025 · 6 mos`;

function hasStoredTheme() {
  try {
    const t = localStorage.getItem('theme');
    return t === 'dark' || t === 'light';
  } catch {
    return false;
  }
}

export function PortfolioHome() {
  const [theme, setTheme] = useState<Theme>(() => (hasStoredTheme() ? getInitialTheme() : 'dark'));

  // The design opens dark; a stored choice still wins.
  useLayoutEffect(() => {
    const initial = hasStoredTheme() ? getInitialTheme() : 'dark';
    applyTheme(initial);
    setTheme(initial);
  }, []);

  const isDark = theme === 'dark';

  return (
    <main className={styles.page}>
      <header className={styles.top}>
        <nav className={styles.links} aria-label="Contact">
          {navLinks.map((link) => (
            <a
              key={link.label}
              className={styles.link}
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              [{link.label}]
            </a>
          ))}
        </nav>
        <button
          type="button"
          className={styles.toggle}
          data-theme-state={theme}
          role="switch"
          aria-checked={!isDark}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => setTheme((current) => toggleTheme(current))}
        >
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.knob} aria-hidden="true" />
        </button>
      </header>

      <section className={styles.intro}>
        <h1 className={styles.name}>Monica Addepalli</h1>
        <p className={styles.tagline}>Product Designer &amp; Design Engineer</p>
        <pre className={styles.tree}>{experience}</pre>
      </section>
    </main>
  );
}

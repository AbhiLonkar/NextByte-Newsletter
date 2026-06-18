import { useEffect, useRef, useState } from 'react';
import ReadingProgress from './ReadingProgress';
import { useScrollDirection } from '../hooks/useScrollDirection';

export default function Header({ meta, sections }) {
  const headerRef = useRef(null);
  const direction = useScrollDirection();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!scrolled) return;
    const header = headerRef.current;
    if (!header) return;
    if (direction === 'down') {
      header.classList.add('hidden');
    } else {
      header.classList.remove('hidden');
    }
  }, [direction, scrolled]);

  useEffect(() => {
    const observers = [];
    sections?.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(sec.id);
        },
        { rootMargin: '-40% 0px -55% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [sections]);

  const navSections = sections?.filter((s) => s.heading) || [];

  return (
    <header
      ref={headerRef}
      className="site-header"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: 'var(--bg)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <ReadingProgress />
      <div
        className="container-editorial"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBlock: '0.7rem',
        }}
      >
        <nav
          aria-label="Article sections"
          style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}
        >
          {navSections.slice(0, 5).map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="hover-underline"
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.7rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color:
                  activeSection === sec.id
                    ? 'var(--accent)'
                    : 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
            >
              {sec.heading.split(' ').slice(0, 3).join(' ')}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <span className="reading-pill">{meta.readingTime}</span>
        </div>
      </div>
    </header>
  );
}

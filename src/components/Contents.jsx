import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const VISIBLE_DEFAULT = 4;

export default function Contents({ sections }) {
  const [expanded, setExpanded] = useState(false);
  const extraRef = useRef(null);
  const items = sections.filter((s) => s.heading);

  const visible = items.slice(0, VISIBLE_DEFAULT);
  const hidden = items.slice(VISIBLE_DEFAULT);

  useEffect(() => {
    const el = extraRef.current;
    if (!el) return;
    if (expanded) {
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        { height: 'auto', opacity: 1, duration: 0.45, ease: 'power2.out' }
      );
    } else {
      gsap.to(el, { height: 0, opacity: 0, duration: 0.3, ease: 'power2.in' });
    }
  }, [expanded]);

  return (
    <div
      style={{
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        marginTop: '3rem',
        marginBottom: '0',
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBlock: '0.85rem',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.65rem',
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--text-primary)',
            }}
          >
            Contents
          </span>
          <span
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.6rem',
              color: 'var(--text-muted)',
              background: 'transparent',
              border: '1px solid var(--border)',
              padding: '0.1em 0.5em',
              letterSpacing: '0.06em',
            }}
          >
            {items.length}
          </span>
        </div>

        {hidden.length > 0 && (
          <button
            onClick={() => setExpanded((e) => !e)}
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.62rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: 0,
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            aria-expanded={expanded}
          >
            {expanded ? 'Show less' : `+${hidden.length} more`}
            <span
              style={{
                display: 'inline-block',
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease',
                lineHeight: 1,
              }}
            >
              ↓
            </span>
          </button>
        )}
      </div>

      {/* Always-visible rows */}
      {visible.map((sec, i) => (
        <ContentsRow key={sec.id} sec={sec} index={i} />
      ))}

      {/* Expandable rows */}
      {hidden.length > 0 && (
        <div
          ref={extraRef}
          style={{ overflow: 'hidden', height: 0, opacity: 0 }}
        >
          {hidden.map((sec, i) => (
            <ContentsRow key={sec.id} sec={sec} index={VISIBLE_DEFAULT + i} />
          ))}
        </div>
      )}
    </div>
  );
}

function ContentsRow({ sec, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={`#${sec.id}`}
      style={{
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: '1.5rem',
        paddingBlock: '0.85rem',
        paddingInline: '0',
        borderBottom: '1px solid var(--border)',
        textDecoration: 'none',
        backgroundColor: hovered ? 'rgba(165,42,26,0.03)' : 'transparent',
        transition: 'background-color 0.18s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.25rem', flex: 1, minWidth: 0 }}>
        <span
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: '0.62rem',
            color: 'var(--border)',
            letterSpacing: '0.06em',
            flexShrink: 0,
            minWidth: '1.4rem',
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(0.95rem, 1.3vw, 1.1rem)',
            fontWeight: 500,
            color: hovered ? 'var(--accent)' : 'var(--text-primary)',
            transition: 'color 0.18s ease',
            lineHeight: 1.3,
            letterSpacing: '-0.01em',
          }}
        >
          {sec.heading}
        </span>
      </div>

      <span
        style={{
          fontFamily: 'var(--font-ui)',
          fontSize: '0.62rem',
          color: hovered ? 'var(--accent)' : 'var(--text-muted)',
          transition: 'color 0.18s ease, transform 0.18s ease',
          transform: hovered ? 'translateX(3px)' : 'translateX(0)',
          display: 'inline-block',
          flexShrink: 0,
        }}
      >
        →
      </span>
    </a>
  );
}

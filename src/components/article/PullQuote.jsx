import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PullQuote({ text, attribution, isClosing = false }) {
  const ref = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });

    if (lineRef.current) {
      tl.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.5, ease: 'power2.inOut', transformOrigin: 'left' }
      );
    }

    tl.fromTo(
      el.querySelector('.quote-text'),
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.2'
    );

    if (el.querySelector('.quote-attribution')) {
      tl.fromTo(
        el.querySelector('.quote-attribution'),
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'power2.out' },
        '-=0.3'
      );
    }
  }, []);

  if (isClosing) {
    return (
      <div
        ref={ref}
        style={{
          padding: '3rem 0',
          borderTop: '2px solid var(--text-primary)',
          borderBottom: '2px solid var(--text-primary)',
          margin: '3rem 0 2rem',
        }}
      >
        <p
          className="quote-text"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
            fontWeight: 400,
            fontStyle: 'italic',
            lineHeight: 1.45,
            color: 'var(--text-primary)',
            maxWidth: '42ch',
          }}
        >
          {text}
        </p>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      style={{
        margin: '3rem 0',
        padding: '2rem 0 2rem 2rem',
        borderLeft: '3px solid var(--text-primary)',
        position: 'relative',
      }}
    >
      <div
        ref={lineRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: 'var(--border)',
          transformOrigin: 'left',
        }}
      />

      <blockquote className="quote-text pull-quote" style={{ paddingLeft: '0.5rem' }}>
        {text}
      </blockquote>

      {attribution && (
        <p
          className="quote-attribution"
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: '0.72rem',
            letterSpacing: '0.08em',
            color: 'var(--text-muted)',
            marginTop: '1rem',
            paddingLeft: '0.5rem',
          }}
        >
          — {attribution}
        </p>
      )}
    </div>
  );
}

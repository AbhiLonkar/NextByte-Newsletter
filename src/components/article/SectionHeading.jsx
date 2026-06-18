import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export default function SectionHeading({ heading, subheading, sectionNumber }) {
  const headRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const el = headRef.current;
    if (!el) return;

    const split = new SplitType(el, { types: 'words' });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    });

    if (lineRef.current) {
      tl.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.4, ease: 'power2.inOut', transformOrigin: 'left' }
      );
    }

    tl.fromTo(
      split.words,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.04,
        ease: 'power3.out',
      },
      '-=0.1'
    );

    return () => split.revert();
  }, []);

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      <div
        ref={lineRef}
        style={{
          height: 1,
          background: 'var(--border)',
          marginBottom: '1.5rem',
          transformOrigin: 'left',
        }}
      />
      {sectionNumber && (
        <span
          style={{
            display: 'block',
            fontFamily: 'var(--font-ui)',
            fontSize: '0.65rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: '0.75rem',
          }}
        >
          {String(sectionNumber).padStart(2, '0')}
        </span>
      )}

      <h2
        ref={headRef}
        className="section-heading"
        style={{ marginBottom: subheading ? '1rem' : 0 }}
      >
        {heading}
      </h2>

      {subheading && (
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.95rem, 1.1vw, 1.1rem)',
            lineHeight: 1.6,
            color: 'var(--text-secondary)',
            fontStyle: 'italic',
            maxWidth: '60ch',
          }}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}

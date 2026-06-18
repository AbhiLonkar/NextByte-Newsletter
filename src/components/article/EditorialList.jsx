import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function EditorialList({ items }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const listItems = el.querySelectorAll('li');
    gsap.fromTo(
      listItems,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <ul
      ref={ref}
      className="list-editorial"
      style={{ listStyle: 'none', margin: '2rem 0' }}
    >
      {items.map((item, i) => (
        <li key={i}>
          <span
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              fontWeight: 500,
              paddingTop: '0.15rem',
              display: 'block',
            }}
          >
            {item.label}
          </span>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.95rem, 1.1vw, 1.05rem)',
              lineHeight: 1.72,
              color: 'var(--text-secondary)',
            }}
          >
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  );
}

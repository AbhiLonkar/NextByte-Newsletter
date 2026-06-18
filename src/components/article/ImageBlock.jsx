import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ImageBlock({ src, alt, caption, size = 'normal', figNumber }) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrap,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    });

    tl.fromTo(
      img,
      { clipPath: 'inset(100% 0 0 0)', scale: 1.05 },
      {
        clipPath: 'inset(0% 0 0 0)',
        scale: 1,
        duration: 1.0,
        ease: 'expo.out',
      }
    );

    tl.fromTo(
      wrap.querySelector('figcaption'),
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
      '-=0.3'
    );

    // Parallax
    gsap.to(img, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: {
        trigger: wrap,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      },
    });
  }, []);

  return (
    <figure
      ref={wrapRef}
      style={{
        margin: '2.5rem 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ overflow: 'hidden' }}>
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          className="editorial-image"
          style={{
            aspectRatio: size === 'wide' ? '16/7' : '4/3',
            objectFit: 'cover',
            width: '100%',
            display: 'block',
          }}
          loading="lazy"
        />
      </div>

      {caption && (
        <figcaption
          style={{
            paddingTop: '0.55rem',
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid var(--border)',
            marginTop: '0',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
              letterSpacing: '0.03em',
              lineHeight: 1.55,
              fontStyle: 'italic',
              maxWidth: '64ch',
            }}
          >
            {caption}
          </p>
          {figNumber && (
            <span
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.65rem',
                color: 'var(--border)',
                letterSpacing: '0.08em',
                whiteSpace: 'nowrap',
                marginLeft: '1.5rem',
              }}
            >
              Fig. {String(figNumber).padStart(2, '0')}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

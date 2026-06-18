import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Masthead() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.masthead-rule', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 0.8,
        ease: 'power2.inOut',
        delay: 0.1,
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} style={{ paddingTop: '5.5rem', paddingBottom: '0' }}>
      <div className="container-editorial">
        <div className="rule-double masthead-rule" />
      </div>
    </div>
  );
}

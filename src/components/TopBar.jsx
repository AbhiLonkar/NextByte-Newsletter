import { useState } from 'react';

export default function TopBar() {
  const [status, setStatus] = useState('idle'); // idle | capturing | generating

  const handleDownload = () => {
    if (status !== 'idle') return;
    setStatus('capturing');

    // ── 1. Collect all GSAP inline styles and force to visible end-state ──
    const saved = [];
    document.querySelectorAll('*').forEach((el) => {
      const s = el.style;
      if (
        s.opacity === '0' ||
        s.visibility === 'hidden' ||
        (s.transform && s.transform !== 'none' && s.transform !== '') ||
        (s.clipPath && s.clipPath !== 'none' && s.clipPath !== '')
      ) {
        saved.push({ el, opacity: s.opacity, visibility: s.visibility, transform: s.transform, clipPath: s.clipPath });
        if (s.opacity === '0')                                        s.opacity    = '1';
        if (s.visibility === 'hidden')                                s.visibility = 'visible';
        if (s.transform && s.transform !== 'none')                   s.transform  = 'none';
        if (s.clipPath  && s.clipPath  !== 'none' && s.clipPath !== '') s.clipPath = 'none';
      }
    });

    // ── 2. Inject a <style> that overrides browser print chrome ──
    const style = document.createElement('style');
    style.id = '__print-override';
    // @page {} removes browser header/footer (URL, date, page numbers)
    style.textContent = `
      @page { margin: 0; size: A4; }
      @media print {
        body { padding: 12mm !important; }
        body > * { position: static !important; }
        main { padding-top: 0 !important; }
      }
    `;
    document.head.appendChild(style);

    // ── 3. Tiny delay so styles settle, then print ──
    setTimeout(() => {
      window.print();

      // ── 4. Restore everything after the print dialog closes ──
      document.head.removeChild(style);
      saved.forEach(({ el, opacity, visibility, transform, clipPath }) => {
        el.style.opacity    = opacity;
        el.style.visibility = visibility;
        el.style.transform  = transform;
        el.style.clipPath   = clipPath;
      });
      setStatus('idle');
    }, 60);
  };

  const label = status === 'capturing' ? 'Preparing…' : 'Download as pdf';

  return (
    <>
      <style>{`
        .dl-btn {
          position: relative;
          overflow: hidden;
          font-family: var(--font-ui);
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-primary);
          background: transparent;
          border: 1px solid var(--border);
          padding: 0.5em 1.2em;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.55em;
          isolation: isolate;
          white-space: nowrap;
        }
        .dl-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--text-primary);
          transform: translateY(101%);
          transition: transform 0.35s cubic-bezier(0.76, 0, 0.24, 1);
          z-index: -1;
        }
        .dl-btn:not(:disabled):hover::before {
          transform: translateY(0);
        }
        .dl-btn:not(:disabled):hover {
          color: var(--bg);
          border-color: var(--text-primary);
          transition: color 0.35s ease, border-color 0.2s ease;
        }
        .dl-btn:not(:disabled):hover .dl-icon {
          transform: translateY(3px);
        }
        .dl-icon {
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          display: flex;
          align-items: center;
        }
        .dl-btn:disabled {
          opacity: 0.5;
          cursor: default;
        }
        .dl-btn-label {
          position: relative;
          z-index: 1;
        }
      `}</style>

      <div
        className="print-hide"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          backgroundColor: 'var(--bg)',
          borderBottom: '1px solid var(--border)',
          height: '56px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          className="container-editorial"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '100%',
          }}
        >
          {/* Left — brand */}
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.15rem',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
              userSelect: 'none',
            }}
          >
            NextByte
          </span>

          {/* Right — download button */}
          <button
            onClick={handleDownload}
            disabled={status !== 'idle'}
            className="dl-btn"
            aria-label="Download article as PDF"
          >
            <span className="dl-icon">
              <svg
                width="11"
                height="11"
                viewBox="0 0 11 11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M5.5 1v6M2.5 4.5l3 3 3-3M1 9h9"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="dl-btn-label">{label}</span>
          </button>
        </div>
      </div>
    </>
  );
}

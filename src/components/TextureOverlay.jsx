export default function TextureOverlay() {
  return (
    <svg
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9997,
        opacity: 0.045,
        mixBlendMode: 'multiply',
      }}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="print-hide"
    >
      <filter id="paper-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.68 0.6"
          numOctaves="5"
          seed="12"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
        <feBlend in="SourceGraphic" mode="multiply" />
      </filter>
      <rect width="100%" height="100%" filter="url(#paper-grain)" />
    </svg>
  );
}

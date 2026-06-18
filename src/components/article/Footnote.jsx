export default function Footnote({ number, text }) {
  return (
    <aside
      style={{
        margin: '1.5rem 0',
        padding: '0.75rem 0',
        borderTop: '1px solid var(--border)',
        display: 'grid',
        gridTemplateColumns: '2rem 1fr',
        gap: '0.5rem',
        alignItems: 'start',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-ui)',
          fontSize: '0.65rem',
          color: 'var(--accent)',
          fontWeight: 500,
          paddingTop: '0.1rem',
        }}
      >
        [{number}]
      </span>
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.82rem',
          lineHeight: 1.65,
          color: 'var(--text-muted)',
          fontStyle: 'italic',
        }}
      >
        {text}
      </p>
    </aside>
  );
}

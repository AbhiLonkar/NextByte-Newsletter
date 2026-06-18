export default function Footer() {
  return (
    <footer style={{ paddingBlock: '1.5rem', marginTop: '0.5rem' }}>
      <div className="container-editorial">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 28, height: 1, background: 'var(--border)', marginRight: '0.9rem' }} />
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.62rem', letterSpacing: '0.2em', color: 'var(--border)' }}>
            ✦
          </span>
          <div style={{ width: 28, height: 1, background: 'var(--border)', marginLeft: '0.9rem' }} />
        </div>
      </div>
    </footer>
  );
}

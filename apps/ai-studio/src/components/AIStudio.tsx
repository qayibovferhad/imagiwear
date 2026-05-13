export default function AIStudio() {
  return (
    <div style={root}>
      <p style={label}>ai-studio · AIStudio</p>
    </div>
  );
}

const root: React.CSSProperties = {
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '24px',
};

const label: React.CSSProperties = {
  fontFamily: 'system-ui, sans-serif',
  fontSize: '14px',
  fontWeight: 600,
  color: '#7c3aed',
  letterSpacing: '0.04em',
};

export default function GarmentScene() {
  return (
    <div style={root}>
      <p style={label}>designer-3d · GarmentScene</p>
    </div>
  );
}

const root: React.CSSProperties = {
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#0a0a0f',
};

const label: React.CSSProperties = {
  fontFamily: 'system-ui, sans-serif',
  fontSize: '14px',
  fontWeight: 600,
  color: '#00f5ff',
  letterSpacing: '0.04em',
};

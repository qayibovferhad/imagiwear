import { lazy, Suspense } from 'react';

const GarmentScene = lazy(() =>
  import('designer3d/GarmentScene').then(m => ({ default: m.default ?? m }))
);
const AIStudio = lazy(() =>
  import('aiStudio/AIStudio').then(m => ({ default: m.default ?? m }))
);

export default function App() {
  return (
    <div style={layout}>
      <aside style={sidebar}>
        <header style={sidebarHeader}>
          <p style={{ fontSize: '18px', fontWeight: 700, color: '#f8fafc' }}>ImagiWear</p>
          <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
            AI-powered garment customisation
          </p>
        </header>
        <Suspense fallback={<Loader />}>
          <AIStudio />
        </Suspense>
      </aside>

      <main style={{ flex: 1, background: '#0a0a0f' }}>
        <Suspense fallback={null}>
          <GarmentScene />
        </Suspense>
      </main>
    </div>
  );
}

function Loader() {
  return (
    <div style={{ padding: '24px', color: '#475569', fontSize: '14px' }}>
      Loading…
    </div>
  );
}

const layout: React.CSSProperties = {
  display: 'flex',
  height: '100vh',
  overflow: 'hidden',
};

const sidebar: React.CSSProperties = {
  width: '320px',
  flexShrink: 0,
  overflowY: 'auto',
  background: '#111118',
  borderRight: '1px solid #2a2a3d',
};

const sidebarHeader: React.CSSProperties = {
  padding: '20px 24px',
  borderBottom: '1px solid #2a2a3d',
};

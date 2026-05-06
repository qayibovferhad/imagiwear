import { lazy, Suspense } from 'react';

// Remotes are loaded at runtime via Module Federation — lazy is correct here.
const GarmentScene = lazy(() => import('designer3d/GarmentScene'));
const AIStudio = lazy(() => import('aiStudio/AIStudio'));

console.log(GarmentScene,'GarmentScene');

function SceneLoader() {
  return (
    <div style={center}>
      <p style={{ color: '#9ca3af', fontSize: '14px' }}>Loading 3D scene…</p>
    </div>
  );
}

function PanelLoader() {
  return (
    <div style={{ padding: '24px', color: '#9ca3af', fontSize: '14px' }}>
      Loading AI Studio…
    </div>
  );
}

export default function App() {
  return (
    <div style={layout}>
      {/* Left sidebar — AI Studio remote */}
      <aside style={sidebar}>
        <header style={sidebarHeader}>
          <p style={{ fontSize: '18px', fontWeight: 700, color: '#111827' }}>ImagiWear</p>
          <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
            AI-powered garment customisation
          </p>
        </header>
        <Suspense fallback={<PanelLoader />}>
          <AIStudio />
        </Suspense>
      </aside>

      {/* Main canvas — Designer 3D remote */}
      <main style={{ flex: 1, background: '#f3f4f6' }}>
        <h1>hjksdfjk</h1>
        <Suspense fallback={<SceneLoader />}>
          <GarmentScene />
        </Suspense>
      </main>
    </div>
  );
}

// ── inline styles (no Tailwind dependency in this entry app) ──────────────────

const layout: React.CSSProperties = {
  display: 'flex',
  height: '100vh',
  overflow: 'hidden',
};

const sidebar: React.CSSProperties = {
  width: '320px',
  flexShrink: 0,
  overflowY: 'auto',
  background: '#ffffff',
  borderRight: '1px solid #e5e7eb',
  boxShadow: '2px 0 8px rgba(0,0,0,0.04)',
};

const sidebarHeader: React.CSSProperties = {
  padding: '20px 24px',
  borderBottom: '1px solid #f3f4f6',
};

const center: React.CSSProperties = {
  display: 'flex',
  height: '100%',
  alignItems: 'center',
  justifyContent: 'center',
};
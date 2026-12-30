import { useProgress } from '@react-three/drei';
import { useAppStore } from '../store/useAppStore.js';

export default function IntroOverlay() {
  const mode = useAppStore((s) => s.mode);
  const setMode = useAppStore((s) => s.setMode);
  const { progress } = useProgress();

  if (mode !== 'intro') return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at 50% 35%, rgba(148,163,184,0.35), rgba(15,23,42,0.88))',
        backdropFilter: 'blur(4px)',
        textAlign: 'center',
        padding: 24,
      }}
    >
      <div style={{ letterSpacing: 4, fontSize: 12, color: '#e2a384', marginBottom: 8 }}>
        DARMAN HETUL BUILDCON LLP · KUDASAN
      </div>
      <h1 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 700, marginBottom: 10 }}>
        Tulip 42 – Darman
      </h1>
      <p style={{ color: '#cbd5e1', maxWidth: 460, marginBottom: 28, fontSize: 15 }}>
        Interactive 2 BHK Architectural Experience · 42 Residences across Wings A & B
      </p>

      <div style={{ width: 260, height: 6, background: 'rgba(255,255,255,0.15)', borderRadius: 99, overflow: 'hidden', marginBottom: 18 }}>
        <div style={{ width: `${Math.max(15, Math.round(progress))}%`, height: '100%', background: '#c26d4a', transition: 'width 0.25s ease' }} />
      </div>

      <button type="button" className="btn primary" style={{ padding: '12px 28px', fontSize: 15 }} onClick={() => setMode('building')}>
        Explore Building (Skip Intro)
      </button>
    </div>
  );
}

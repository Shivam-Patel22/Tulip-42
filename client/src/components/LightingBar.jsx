import { useAppStore } from '../store/useAppStore.js';

const LIGHTS = [
  { id: 'day', label: 'Day' },
  { id: 'evening', label: 'Evening' },
  { id: 'night', label: 'Night' },
];

export default function LightingBar() {
  const mode = useAppStore((s) => s.mode);
  const lighting = useAppStore((s) => s.lighting);
  const setLighting = useAppStore((s) => s.setLighting);

  if (mode === 'intro') return null;

  return (
    <div className="hud-pill" style={{ display: 'flex', gap: 6, padding: 6 }}>
      {LIGHTS.map((l) => (
        <button
          key={l.id}
          type="button"
          className={`btn ${lighting === l.id ? 'active' : ''}`}
          onClick={() => setLighting(l.id)}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

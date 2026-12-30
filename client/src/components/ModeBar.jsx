import { useAppStore } from '../store/useAppStore.js';

const MODES = [
  { id: 'building', label: 'Building' },
  { id: 'topView', label: 'From Above' },
  { id: 'walk', label: 'Walk Inside' },
];

export default function ModeBar() {
  const mode = useAppStore((s) => s.mode);
  const setMode = useAppStore((s) => s.setMode);
  const setWalkStage = useAppStore((s) => s.setWalkStage);

  if (mode === 'intro') return null;

  return (
    <div className="hud-pill" style={{ display: 'flex', gap: 6, padding: 6 }}>
      {MODES.map((m) => (
        <button
          key={m.id}
          type="button"
          className={`btn ${mode === m.id ? 'active' : ''}`}
          onClick={() => {
            if (m.id === 'walk') setWalkStage('lobby');
            setMode(m.id);
          }}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

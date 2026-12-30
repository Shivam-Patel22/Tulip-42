import { useAppStore } from '../store/useAppStore.js';

const FINISHES = ['bare', 'unfurnished', 'furnished'];
const THEMES = [
  { id: 'walnut', label: 'Warm Walnut' },
  { id: 'oak', label: 'White Oak' },
  { id: 'emerald', label: 'Emerald' },
];

export default function FinishPanel() {
  const mode = useAppStore((s) => s.mode);
  const finish = useAppStore((s) => s.finish);
  const setFinish = useAppStore((s) => s.setFinish);
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);

  if (mode !== 'topView' && mode !== 'walk') return null;

  return (
    <div className="hud-pill left-panel">
      <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 6, textTransform: 'uppercase' }}>Finish Level</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
        {FINISHES.map((f) => (
          <button key={f} type="button" className={`btn ${finish === f ? 'active' : ''}`} onClick={() => setFinish(f)}>
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {finish === 'furnished' && (
        <>
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 6, textTransform: 'uppercase' }}>Interior Theme</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {THEMES.map((t) => (
              <button key={t.id} type="button" className={`btn ${theme === t.id ? 'active' : ''}`} onClick={() => setTheme(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

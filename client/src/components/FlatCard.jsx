import { useAppStore } from '../store/useAppStore.js';

export default function FlatCard() {
  const mode = useAppStore((s) => s.mode);
  const flats = useAppStore((s) => s.flats);
  const selectedFlat = useAppStore((s) => s.selectedFlat);
  const setSelectedFlat = useAppStore((s) => s.setSelectedFlat);
  const setMode = useAppStore((s) => s.setMode);
  const setWalkStage = useAppStore((s) => s.setWalkStage);

  if (mode !== 'building' && mode !== 'topView') return null;

  const flat = flats.find((f) => f.number === selectedFlat) || flats[0];
  if (!flat) return null;

  return (
    <div className="hud-pill side-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div>
          <div style={{ fontSize: 11, color: '#e2a384' }}>WING {flat.wing} · FLOOR {flat.floor}</div>
          <h2 style={{ fontSize: 22 }}>{flat.number}</h2>
        </div>
        <span style={{ fontSize: 12, padding: '4px 8px', borderRadius: 6, background: 'rgba(255,255,255,0.1)' }}>
          {flat.facing} · {flat.layout}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12, fontSize: 12 }}>
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: 8, borderRadius: 8 }}>
          <div style={{ color: '#94a3b8' }}>Area</div>
          <strong>{flat.areaSqft ? `${flat.areaSqft} sq.ft` : 'On request'}</strong>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: 8, borderRadius: 8 }}>
          <div style={{ color: '#94a3b8' }}>Price</div>
          <strong>{flat.price ? `₹${flat.price}` : 'On request'}</strong>
        </div>
      </div>

      {mode === 'building' && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 6 }}>ALL 42 FLATS (SELECT)</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4 }}>
            {flats.map((f) => (
              <button
                key={f.number}
                type="button"
                className={`btn ${f.number === selectedFlat ? 'active' : ''}`}
                style={{ padding: '4px 2px', fontSize: 10 }}
                onClick={() => setSelectedFlat(f.number)}
              >
                {f.number}
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {mode === 'building' && (
          <button type="button" className="btn primary" onClick={() => setMode('topView')}>
            See the whole home
          </button>
        )}
        <button
          type="button"
          className="btn"
          onClick={() => {
            setWalkStage(mode === 'topView' ? 'flat' : 'lobby');
            setMode('walk');
          }}
        >
          {mode === 'topView' ? 'Walk into the home' : 'Walk in from the lobby'}
        </button>
      </div>
    </div>
  );
}

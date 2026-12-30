import { useState } from 'react';
import { useAppStore } from '../store/useAppStore.js';

const LEVELS = ['B', 'G', 1, 2, 3, 4, 5, 6, 7, 'T'];

const STATUS_STYLE = {
  available: { label: 'Available', color: '#22c55e' },
  sold: { label: 'Sold', color: '#ef4444' },
  booked: { label: 'Reserved', color: '#f59e0b' },
  hold: { label: 'Reserved', color: '#f59e0b' },
  unconfirmed: { label: 'Unconfirmed', color: '#94a3b8' },
};

export default function FlatCard() {
  const mode = useAppStore((s) => s.mode);
  const flats = useAppStore((s) => s.flats);
  const selectedFlat = useAppStore((s) => s.selectedFlat);
  const setSelectedFlat = useAppStore((s) => s.setSelectedFlat);
  const selectedLevel = useAppStore((s) => s.selectedLevel);
  const setSelectedLevel = useAppStore((s) => s.setSelectedLevel);
  const selectedWing = useAppStore((s) => s.selectedWing);
  const setSelectedWing = useAppStore((s) => s.setSelectedWing);
  const setMode = useAppStore((s) => s.setMode);
  const setWalkStage = useAppStore((s) => s.setWalkStage);

  const [showEnquiry, setShowEnquiry] = useState(false);
  const [enqName, setEnqName] = useState('');
  const [enqPhone, setEnqPhone] = useState('');
  const [enqMsg, setEnqMsg] = useState(null);

  if (mode !== 'building' && mode !== 'topView') return null;

  const flat = flats.find((f) => f.number === selectedFlat) || flats[0];
  if (!flat) return null;

  const hasDetailedModel = flat.layout === 'L1';
  const st = STATUS_STYLE[flat.status || 'unconfirmed'] || STATUS_STYLE.unconfirmed;
  const isResFloor = typeof selectedLevel === 'number';
  const floorFlats = isResFloor
    ? flats.filter((f) => f.floor === selectedLevel && (selectedWing === 'ALL' || f.wing === selectedWing))
    : [];

  const submitEnquiry = async (e) => {
    e.preventDefault();
    setEnqMsg(null);
    if (!enqName.trim() || enqPhone.trim().length < 8) {
      setEnqMsg('Enter valid name and 8+ digit phone.');
      return;
    }
    try {
      const base = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${base}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: enqName.trim(), phone: enqPhone.trim(), flatNumber: flat.number }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `HTTP ${res.status}`);
      }
      setEnqMsg('Enquiry saved.');
      setEnqName('');
      setEnqPhone('');
    } catch (err) {
      setEnqMsg(`Unable to submit (${err.message}).`);
    }
  };

  return (
    <div className="hud-pill side-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div>
          <div style={{ fontSize: 11, color: '#e2a384' }}>WING {flat.wing} · FLOOR {flat.floor}</div>
          <h2 style={{ fontSize: 22 }}>{flat.number}</h2>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: 12, padding: '4px 8px', borderRadius: 6, background: 'rgba(255,255,255,0.1)' }}>
            {flat.facing} · {flat.layout}
          </span>
          <div style={{ fontSize: 11, color: st.color, marginTop: 4 }}>● {st.label}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10, fontSize: 12 }}>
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
        <>
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 4 }}>LEVEL & WING</div>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 6 }}>
            {LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                className={`btn ${selectedLevel === lv ? 'active' : ''}`}
                style={{ padding: '4px 7px', fontSize: 11 }}
                onClick={() => setSelectedLevel(lv)}
              >
                {typeof lv === 'number' ? `F${lv}` : lv}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
            {['ALL', 'A', 'B'].map((w) => (
              <button
                key={w}
                type="button"
                className={`btn ${selectedWing === w ? 'active' : ''}`}
                style={{ flex: 1, padding: '4px 6px', fontSize: 11 }}
                onClick={() => setSelectedWing(w)}
              >
                {w === 'ALL' ? 'Both Wings' : `Wing ${w}`}
              </button>
            ))}
          </div>

          {isResFloor ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4, marginBottom: 10 }}>
              {floorFlats.map((f) => (
                <button
                  key={f.number}
                  type="button"
                  className={`btn ${f.number === selectedFlat ? 'active' : ''}`}
                  style={{ padding: '6px 4px', fontSize: 11 }}
                  onClick={() => setSelectedFlat(f.number)}
                >
                  {f.number}
                </button>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 12, color: '#cbd5e1', background: 'rgba(255,255,255,0.05)', padding: 8, borderRadius: 8, marginBottom: 10 }}>
              {selectedLevel === 'B' && 'Basement: 35 car parks, 5.4m/4.57m/5.8m driveways, A&B foyer, U.G.W.T.'}
              {selectedLevel === 'G' && 'Ground: 6 shops, indoor games, garden, A&B foyer, meter room, 11 open parks.'}
              {selectedLevel === 'T' && 'Terrace: Multi-purpose hall, foyer, jogging track, yoga, sitting, garden.'}
            </div>
          )}

          <div style={{ display: 'flex', gap: 8, fontSize: 10, color: '#94a3b8', marginBottom: 10, flexWrap: 'wrap' }}>
            <span><span style={{ color: '#22c55e' }}>●</span> Available</span>
            <span><span style={{ color: '#ef4444' }}>●</span> Sold</span>
            <span><span style={{ color: '#f59e0b' }}>●</span> Reserved</span>
            <span><span style={{ color: '#94a3b8' }}>●</span> Unconfirmed</span>
          </div>
        </>
      )}

      {!hasDetailedModel && (
        <div style={{ fontSize: 11, color: '#fbbf24', background: 'rgba(245,158,11,0.12)', padding: 8, borderRadius: 8, marginBottom: 10 }}>
          Detailed 3D interior for Layout {flat.layout} is pending architectural confirmation. Select an L1 flat (e.g. A-201) for full cutaway & walkthrough.
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {mode === 'building' && (
          <button type="button" className="btn primary" disabled={!hasDetailedModel} style={{ opacity: hasDetailedModel ? 1 : 0.5 }} onClick={() => setMode('topView')}>
            See the whole home
          </button>
        )}
        <button
          type="button"
          className="btn"
          disabled={!hasDetailedModel}
          style={{ opacity: hasDetailedModel ? 1 : 0.5 }}
          onClick={() => {
            setWalkStage(mode === 'topView' ? 'flat' : 'lobby');
            setMode('walk');
          }}
        >
          {mode === 'topView' ? 'Walk into the home' : 'Walk in from the lobby'}
        </button>
        <button type="button" className="btn" onClick={() => setShowEnquiry(!showEnquiry)}>
          {showEnquiry ? 'Close Enquiry' : 'Enquire about this flat'}
        </button>
      </div>

      {showEnquiry && (
        <form onSubmit={submitEnquiry} style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <input placeholder="Your name" value={enqName} onChange={(e) => setEnqName(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid rgba(255,255,255,0.2)', background: '#0f172a', color: '#fff' }} />
          <input placeholder="Phone number" value={enqPhone} onChange={(e) => setEnqPhone(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid rgba(255,255,255,0.2)', background: '#0f172a', color: '#fff' }} />
          <button type="submit" className="btn primary">Submit Enquiry ({flat.number})</button>
          {enqMsg && <div style={{ fontSize: 11, color: '#e2a384' }}>{enqMsg}</div>}
        </form>
      )}
    </div>
  );
}

import { useAppStore } from '../store/useAppStore.js';
import { ROOM_SHORTCUTS } from '../data/flatsCatalog.js';

export default function RoomBar() {
  const mode = useAppStore((s) => s.mode);
  const walkStage = useAppStore((s) => s.walkStage);
  const setActiveRoom = useAppStore((s) => s.setActiveRoom);
  const setWalkStage = useAppStore((s) => s.setWalkStage);
  const isSitting = useAppStore((s) => s.isSitting);
  const setIsSitting = useAppStore((s) => s.setIsSitting);

  if (mode !== 'walk') return null;

  return (
    <div className="hud-pill bottom-bar">
      {walkStage === 'flat' ? (
        <>
          {ROOM_SHORTCUTS.map((r) => (
            <button key={r.id} type="button" className="btn" onClick={() => setActiveRoom(r.id)}>
              {r.label}
            </button>
          ))}
          <button type="button" className={`btn ${isSitting ? 'active' : ''}`} onClick={() => setIsSitting(!isSitting)}>
            {isSitting ? 'Stand (C)' : 'Sit (C)'}
          </button>
          <button type="button" className="btn" onClick={() => setWalkStage('lobby')}>
            Return to Lobby
          </button>
        </>
      ) : (
        <div style={{ fontSize: 12, padding: '6px 10px', color: '#cbd5e1' }}>
          Click the prompt in the 3D view to ride the lift or enter the flat · Esc releases mouse look
        </div>
      )}
    </div>
  );
}

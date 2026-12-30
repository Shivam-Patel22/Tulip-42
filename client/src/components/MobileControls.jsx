import { useState } from 'react';
import { useAppStore } from '../store/useAppStore.js';

export default function MobileControls() {
  const mode = useAppStore((s) => s.mode);
  const walkStage = useAppStore((s) => s.walkStage);
  const setMobileMove = useAppStore((s) => s.setMobileMove);
  const [touchOrigin, setTouchOrigin] = useState(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });

  if (mode !== 'walk' || walkStage !== 'flat') return null;

  const onStart = (e) => {
    const t = e.touches[0];
    setTouchOrigin({ x: t.clientX, y: t.clientY });
  };
  const onMove = (e) => {
    if (!touchOrigin) return;
    const t = e.touches[0];
    const dx = Math.max(-36, Math.min(36, t.clientX - touchOrigin.x));
    const dy = Math.max(-36, Math.min(36, t.clientY - touchOrigin.y));
    setKnob({ x: dx, y: dy });
    setMobileMove({ x: dx / 36, y: dy / 36 });
  };
  const onEnd = () => {
    setTouchOrigin(null);
    setKnob({ x: 0, y: 0 });
    setMobileMove({ x: 0, y: 0 });
  };

  return (
    <div
      onTouchStart={onStart}
      onTouchMove={onMove}
      onTouchEnd={onEnd}
      style={{
        position: 'fixed',
        left: 14,
        bottom: 76,
        width: 82,
        height: 82,
        borderRadius: '50%',
        background: 'rgba(15, 23, 42, 0.55)',
        border: '1px solid rgba(255,255,255,0.25)',
        zIndex: 25,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        touchAction: 'none',
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          background: '#c26d4a',
          transform: `translate(${knob.x}px, ${knob.y}px)`,
        }}
      />
    </div>
  );
}

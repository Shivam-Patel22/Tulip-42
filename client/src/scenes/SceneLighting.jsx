import { useAppStore } from '../store/useAppStore.js';

const PRESETS = {
  day: { bg: '#9ec5e8', sunPos: [35, 45, 25], sunInt: 2.2, sunCol: '#fff7e8', ambInt: 0.7 },
  evening: { bg: '#4b3b5c', sunPos: [45, 18, 30], sunInt: 1.4, sunCol: '#ff9d5c', ambInt: 0.45 },
  night: { bg: '#0b1124', sunPos: [30, 40, 20], sunInt: 0.25, sunCol: '#6b88d6', ambInt: 0.25 },
};

export default function SceneLighting() {
  const lighting = useAppStore((s) => s.lighting);
  const p = PRESETS[lighting] || PRESETS.day;

  return (
    <>
      <color attach="background" args={[p.bg]} />
      <ambientLight intensity={p.ambInt} />
      <directionalLight
        position={p.sunPos}
        intensity={p.sunInt}
        color={p.sunCol}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
    </>
  );
}

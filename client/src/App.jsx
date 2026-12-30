import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useAppStore } from './store/useAppStore.js';
import { fetchFlats } from './api/flatsApi.js';
import SceneLighting from './scenes/SceneLighting.jsx';
import BuildingScene from './scenes/BuildingScene.jsx';
import TopViewScene from './scenes/TopViewScene.jsx';
import WalkthroughScene from './scenes/WalkthroughScene.jsx';
import IntroOverlay from './components/IntroOverlay.jsx';
import ModeBar from './components/ModeBar.jsx';
import LightingBar from './components/LightingBar.jsx';
import FinishPanel from './components/FinishPanel.jsx';
import FlatCard from './components/FlatCard.jsx';
import RoomBar from './components/RoomBar.jsx';
import MobileControls from './components/MobileControls.jsx';

export default function App() {
  const mode = useAppStore((s) => s.mode);
  const setFlats = useAppStore((s) => s.setFlats);

  useEffect(() => {
    fetchFlats().then(setFlats);
  }, [setFlats]);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <Canvas shadows camera={{ position: [42, 24, 52], fov: 45, near: 0.1, far: 500 }}>
        <SceneLighting />
        <Suspense fallback={null}>
          {(mode === 'intro' || mode === 'building') && <BuildingScene />}
          {mode === 'topView' && <TopViewScene />}
          {mode === 'walk' && <WalkthroughScene />}
        </Suspense>
      </Canvas>

      <IntroOverlay />

      <div className="top-bar">
        <div className="hud-pill" style={{ padding: '8px 14px', fontWeight: 700, letterSpacing: 1 }}>
          TULIP 42 <span style={{ fontWeight: 400, fontSize: 12, color: '#cbd5e1' }}>· Kudasan</span>
        </div>
        <ModeBar />
        <LightingBar />
      </div>

      <FinishPanel />
      <FlatCard />
      <RoomBar />
      <MobileControls />
    </div>
  );
}

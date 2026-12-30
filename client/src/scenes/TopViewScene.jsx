import { useEffect } from 'react';
import { useGLTF, OrbitControls, Html } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useAppStore } from '../store/useAppStore.js';
import { TOPVIEW_LABELS } from '../data/flatsCatalog.js';
import { applyFlatThemeAndFinish } from '../utils/flatMaterials.js';

export default function TopViewScene() {
  const { scene } = useGLTF('/models/flat-L1.glb');
  const finish = useAppStore((s) => s.finish);
  const theme = useAppStore((s) => s.theme);
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(-4.2, 13.5, 8.5);
    camera.lookAt(-4.2, 0.5, 0.3);
  }, [camera]);

  useEffect(() => {
    applyFlatThemeAndFinish(scene, finish, theme, false);
  }, [scene, finish, theme]);

  return (
    <>
      <OrbitControls target={[-4.2, 0.5, 0.3]} minDistance={4} maxDistance={28} maxPolarAngle={Math.PI / 2 - 0.05} />
      <primitive object={scene} />
      {TOPVIEW_LABELS.map((r) => (
        <Html key={r.name} position={r.pos} center distanceFactor={14}>
          <div className="room-tag">
            <strong>{r.name}</strong>
            <div>{r.size}</div>
          </div>
        </Html>
      ))}
    </>
  );
}

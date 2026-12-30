import { useEffect, useMemo } from 'react';
import { useGLTF, OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useAppStore } from '../store/useAppStore.js';
import { TOPVIEW_LABELS } from '../data/flatsCatalog.js';

const THEME_COLORS = {
  walnut: { wall: '#ede6d6', floor: '#dbd6ca', wood: '#593821', fabric: '#527a9e' },
  oak: { wall: '#f2f2f0', floor: '#e6e4dc', wood: '#b89c78', fabric: '#9e9991' },
  emerald: { wall: '#ebe9e0', floor: '#e0ded6', wood: '#382417', fabric: '#124733' },
};

export default function TopViewScene() {
  const { scene } = useGLTF('/models/flat-L1.glb');
  const finish = useAppStore((s) => s.finish);
  const theme = useAppStore((s) => s.theme);

  const mats = useMemo(() => {
    const t = THEME_COLORS[theme] || THEME_COLORS.walnut;
    return {
      wall: new THREE.MeshStandardMaterial({ color: t.wall, roughness: 0.75 }),
      floor: new THREE.MeshStandardMaterial({ color: t.floor, roughness: 0.25 }),
      wood: new THREE.MeshStandardMaterial({ color: t.wood, roughness: 0.45 }),
      fabric: new THREE.MeshStandardMaterial({ color: t.fabric, roughness: 0.85 }),
      bare: new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.9 }),
    };
  }, [theme]);

  useEffect(() => {
    scene.traverse((obj) => {
      if (!obj.isMesh) return;
      const n = obj.name;
      if (n.startsWith('col_') || n.endsWith('_Ceiling')) {
        obj.visible = false;
        return;
      }
      const isFurn = n.startsWith('furn_') || n.startsWith('kit_') || n.startsWith('bath_');
      if (isFurn) {
        obj.visible = finish === 'furnished';
      } else {
        obj.visible = true;
      }

      if (finish === 'bare') {
        if (!obj.userData.origMat) obj.userData.origMat = obj.material;
        obj.material = mats.bare;
        return;
      }
      if (n.includes('_Wall_')) obj.material = mats.wall;
      else if (n.endsWith('_Floor') && !n.includes('Balcony') && !n.includes('Foyer')) obj.material = mats.floor;
      else if (n.includes('Sofa_Seat') || n.includes('Sofa_Back') || n.includes('Sofa_Arm') || n.includes('Sofa_Chaise')) obj.material = mats.fabric;
      else if (n.includes('Plinth') || n.includes('TVConsole_Body') || n.includes('Dining_Top') || n.includes('BaseCabinets')) obj.material = mats.wood;
    });
  }, [scene, finish, mats]);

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

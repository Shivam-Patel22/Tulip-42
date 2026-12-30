import { useEffect, useMemo, useRef } from 'react';
import { useGLTF, OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useAppStore } from '../store/useAppStore.js';

const FLAT_RE = /^[AB]-[1-7]0[1-3]$/;
const LEVEL_Y = { B: 0, G: 2, 1: 5, 2: 8, 3: 11, 4: 14, 5: 17, 6: 20, 7: 23, T: 26 };

export default function BuildingScene() {
  const building = useGLTF('/models/building.glb');
  const surroundings = useGLTF('/models/surroundings.glb');
  const terrace = useGLTF('/models/terrace.glb');

  const selectedFlat = useAppStore((s) => s.selectedFlat);
  const setSelectedFlat = useAppStore((s) => s.setSelectedFlat);
  const selectedLevel = useAppStore((s) => s.selectedLevel);
  const mode = useAppStore((s) => s.mode);
  const orbitRef = useRef();
  const { camera } = useThree();

  const highlightMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#d97757', emissive: '#9a3412', emissiveIntensity: 0.55 }),
    []
  );

  useEffect(() => {
    if (mode === 'building') {
      camera.position.set(42, 24, 52);
      camera.lookAt(14.5, 11, 28);
    }
  }, [mode, camera]);

  useEffect(() => {
    building.scene.traverse((obj) => {
      if (!obj.isMesh || !FLAT_RE.test(obj.name)) return;
      if (!obj.userData.origMat) obj.userData.origMat = obj.material;
      obj.material = obj.name === selectedFlat ? highlightMat : obj.userData.origMat;
    });
  }, [building.scene, selectedFlat, highlightMat]);

  useFrame((state, delta) => {
    if (mode === 'intro') {
      const t = state.clock.elapsedTime;
      const targetPos = new THREE.Vector3(
        14.5 + Math.cos(t * 0.25) * 34,
        24 + Math.sin(t * 0.25) * 4,
        28 + Math.sin(t * 0.25) * 34
      );
      camera.position.lerp(targetPos, Math.min(1, delta * 1.5));
      camera.lookAt(14.5, 11, 28);
    } else if (mode === 'building' && orbitRef.current) {
      const targetY = LEVEL_Y[selectedLevel] ?? 11;
      orbitRef.current.target.y = THREE.MathUtils.lerp(orbitRef.current.target.y, targetY, Math.min(1, delta * 3));
      orbitRef.current.update();
    }
  });

  const handlePointerDown = (e) => {
    if (mode !== 'building') return;
    let cur = e.object;
    while (cur) {
      if (FLAT_RE.test(cur.name)) {
        e.stopPropagation();
        setSelectedFlat(cur.name);
        return;
      }
      cur = cur.parent;
    }
  };

  return (
    <>
      <OrbitControls
        ref={orbitRef}
        enabled={mode === 'building'}
        target={[14.5, 11, 28]}
        minDistance={12}
        maxDistance={90}
        maxPolarAngle={Math.PI / 2 - 0.04}
      />
      <primitive object={surroundings.scene} />
      <primitive object={terrace.scene} />
      <primitive object={building.scene} onPointerDown={handlePointerDown} />
    </>
  );
}

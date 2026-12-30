import { useEffect, useMemo, useRef, useState } from 'react';
import { useGLTF, PointerLockControls, Html } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useAppStore } from '../store/useAppStore.js';
import { ROOM_SHORTCUTS } from '../data/flatsCatalog.js';

export default function WalkthroughScene() {
  const flatGltf = useGLTF('/models/flat-L1.glb');
  const lobbyGltf = useGLTF('/models/lobby.glb');

  const walkStage = useAppStore((s) => s.walkStage);
  const setWalkStage = useAppStore((s) => s.setWalkStage);
  const selectedFlat = useAppStore((s) => s.selectedFlat);
  const activeRoom = useAppStore((s) => s.activeRoom);
  const setActiveRoom = useAppStore((s) => s.setActiveRoom);
  const isSitting = useAppStore((s) => s.isSitting);
  const setIsSitting = useAppStore((s) => s.setIsSitting);
  const mobileMove = useAppStore((s) => s.mobileMove);

  const { camera } = useThree();
  const keys = useRef({});
  const [liftFloor, setLiftFloor] = useState(0);
  const targetFloor = Number(selectedFlat.split('-')[1]?.[0] || 2);

  // Collect collision AABBs from col_* meshes in flat-L1.glb
  const colliders = useMemo(() => {
    const boxes = [];
    flatGltf.scene.updateMatrixWorld(true);
    flatGltf.scene.traverse((obj) => {
      if (!obj.isMesh) return;
      if (obj.name.startsWith('col_')) {
        obj.visible = false;
        if (!obj.name.includes('FloorBounds')) {
          const box = new THREE.Box3().setFromObject(obj);
          boxes.push(box);
        }
      } else if (obj.name.endsWith('_Ceiling')) {
        obj.visible = true;
      }
    });
    return boxes;
  }, [flatGltf.scene]);

  // Keyboard listeners for WASD + C (sit)
  useEffect(() => {
    const down = (e) => {
      keys.current[e.code] = true;
      if (e.code === 'KeyC' && walkStage === 'flat') {
        setIsSitting(!useAppStore.getState().isSitting);
      }
    };
    const up = (e) => {
      keys.current[e.code] = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [walkStage, setIsSitting]);

  // Position camera when walkStage or room shortcut changes
  useEffect(() => {
    if (walkStage === 'lobby') {
      camera.position.set(16.2, 1.65, -24.5);
      camera.lookAt(14.5, 1.5, -28.5);
    } else if (walkStage === 'lift') {
      setLiftFloor(0);
      camera.position.set(13.3, 1.65, -27.5);
      camera.lookAt(14.2, 1.5, -27.5);
    } else if (walkStage === 'door') {
      camera.position.set(0.95, 1.6, -3.6);
      camera.lookAt(0.95, 1.5, -2.0);
    } else if (walkStage === 'flat') {
      camera.position.set(0.0, 1.6, 1.4);
      camera.lookAt(0.0, 1.2, -1.5);
    }
  }, [walkStage, camera]);

  useEffect(() => {
    if (!activeRoom || walkStage !== 'flat') return;
    const rm = ROOM_SHORTCUTS.find((r) => r.id === activeRoom);
    if (rm) {
      camera.position.set(...rm.pos);
      camera.lookAt(...rm.lookAt);
      setActiveRoom(null);
    }
  }, [activeRoom, walkStage, camera, setActiveRoom]);

  // Animated lift ride + lift door open/close
  useEffect(() => {
    if (walkStage !== 'lift') return undefined;
    const timer = setInterval(() => {
      setLiftFloor((f) => {
        if (f >= targetFloor) {
          clearInterval(timer);
          setWalkStage('door');
          return f;
        }
        return f + 1;
      });
    }, 650);
    return () => clearInterval(timer);
  }, [walkStage, targetFloor, setWalkStage]);

  // Animate Lift_1 doors in lobby.glb + first-person movement + wall collision
  useFrame((_, delta) => {
    const doorL = lobbyGltf.scene.getObjectByName('Lift_1_Door_L');
    const doorR = lobbyGltf.scene.getObjectByName('Lift_1_Door_R');
    if (doorL && doorR) {
      const openOffset = walkStage === 'lobby' ? 0.45 : 0.0;
      doorL.position.z = THREE.MathUtils.lerp(doorL.position.z, -27.25 + openOffset, Math.min(1, delta * 4));
      doorR.position.z = THREE.MathUtils.lerp(doorR.position.z, -27.75 - openOffset, Math.min(1, delta * 4));
    }

    if (walkStage !== 'flat') return;
    if (isSitting) {
      camera.position.lerp(new THREE.Vector3(1.05, 1.05, 0.55), Math.min(1, delta * 5));
      return;
    }
    const speed = 3.2 * delta;
    const fwd = new THREE.Vector3();
    camera.getWorldDirection(fwd);
    fwd.y = 0;
    fwd.normalize();
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();

    const move = new THREE.Vector3();
    if (keys.current.KeyW || keys.current.ArrowUp) move.add(fwd);
    if (keys.current.KeyS || keys.current.ArrowDown) move.sub(fwd);
    if (keys.current.KeyD || keys.current.ArrowRight) move.add(right);
    if (keys.current.KeyA || keys.current.ArrowLeft) move.sub(right);
    if (Math.abs(mobileMove.y) > 0.05) move.addScaledVector(fwd, -mobileMove.y);
    if (Math.abs(mobileMove.x) > 0.05) move.addScaledVector(right, mobileMove.x);

    if (move.lengthSq() > 0) {
      move.normalize().multiplyScalar(speed);
      const next = camera.position.clone().add(move);
      const playerBox = new THREE.Box3(
        new THREE.Vector3(next.x - 0.25, 0.2, next.z - 0.25),
        new THREE.Vector3(next.x + 0.25, 1.8, next.z + 0.25)
      );
      const blocked = colliders.some((c) => c.intersectsBox(playerBox));
      if (!blocked) {
        camera.position.x = next.x;
        camera.position.z = next.z;
      }
      camera.position.y = 1.6;
    }
  });

  const handleMarkerClick = (e) => {
    if (e.object.name.startsWith('mk_')) {
      e.stopPropagation();
      const p = new THREE.Vector3();
      e.object.getWorldPosition(p);
      camera.position.set(p.x, 1.6, p.z);
    }
  };

  return (
    <>
      <PointerLockControls />
      {walkStage === 'lobby' || walkStage === 'lift' ? (
        <group>
          <primitive object={lobbyGltf.scene} />
          <Html position={[14.2, 2.3, -27.5]} center>
            <div className="hud-pill" style={{ padding: '8px 12px', fontSize: 12 }}>
              {walkStage === 'lobby' ? (
                <button type="button" className="btn primary" onClick={() => setWalkStage('lift')}>
                  Enter Lift to Floor {targetFloor}
                </button>
              ) : (
                <div>
                  Riding Lift — Floor {liftFloor} / {targetFloor}{' '}
                  <button type="button" className="btn" style={{ marginLeft: 8 }} onClick={() => setWalkStage('flat')}>
                    Skip to {selectedFlat}
                  </button>
                </div>
              )}
            </div>
          </Html>
        </group>
      ) : (
        <group>
          <primitive object={flatGltf.scene} onPointerDown={handleMarkerClick} />
          {walkStage === 'door' && (
            <Html position={[0.95, 1.8, -2.7]} center>
              <div className="hud-pill" style={{ padding: '8px 12px' }}>
                <button type="button" className="btn primary" onClick={() => setWalkStage('flat')}>
                  Open Door — Enter {selectedFlat}
                </button>
              </div>
            </Html>
          )}
        </group>
      )}
    </>
  );
}

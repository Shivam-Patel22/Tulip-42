import { useEffect, useMemo, useRef, useState } from 'react';
import { useGLTF, Html } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useAppStore } from '../store/useAppStore.js';
import { ROOM_SHORTCUTS } from '../data/flatsCatalog.js';
import { applyFlatThemeAndFinish } from '../utils/flatMaterials.js';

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
  const finish = useAppStore((s) => s.finish);
  const theme = useAppStore((s) => s.theme);

  const { camera, gl } = useThree();
  const keys = useRef({});
  const doorOpenRef = useRef(false);
  const dragLook = useRef({ active: false, x: 0, y: 0, yaw: 0, pitch: 0 });
  const [liftChoice, setLiftChoice] = useState(1);
  const [liftFloor, setLiftFloor] = useState(0);
  const targetFloor = Number(selectedFlat.split('-')[1]?.[0] || 2);

  useEffect(() => {
    applyFlatThemeAndFinish(flatGltf.scene, finish, theme, true);
  }, [flatGltf.scene, finish, theme]);

  const colliders = useMemo(() => {
    const boxes = [];
    flatGltf.scene.updateMatrixWorld(true);
    flatGltf.scene.traverse((obj) => {
      if (!obj.isMesh) return;
      if (obj.name.startsWith('col_')) {
        obj.visible = false;
        if (!obj.name.includes('FloorBounds')) {
          boxes.push(new THREE.Box3().setFromObject(obj));
        }
      }
    });
    return boxes;
  }, [flatGltf.scene]);

  // Safe drag-look + optional pointer-lock without throwing WrongDocumentError in iframes/mobile
  useEffect(() => {
    const dom = gl.domElement;
    const euler = new THREE.Euler(0, 0, 0, 'YXZ');
    const onDown = (e) => {
      dragLook.current.active = true;
      dragLook.current.x = e.clientX;
      dragLook.current.y = e.clientY;
    };
    const onMove = (e) => {
      if (document.pointerLockElement === dom) {
        euler.setFromQuaternion(camera.quaternion);
        euler.y -= e.movementX * 0.0022;
        euler.x = Math.max(-1.3, Math.min(1.3, euler.x - e.movementY * 0.0022));
        camera.quaternion.setFromEuler(euler);
        return;
      }
      if (!dragLook.current.active) return;
      const dx = e.clientX - dragLook.current.x;
      const dy = e.clientY - dragLook.current.y;
      dragLook.current.x = e.clientX;
      dragLook.current.y = e.clientY;
      euler.setFromQuaternion(camera.quaternion);
      euler.y -= dx * 0.003;
      euler.x = Math.max(-1.3, Math.min(1.3, euler.x - dy * 0.003));
      camera.quaternion.setFromEuler(euler);
    };
    const onUp = () => { dragLook.current.active = false; };
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [gl, camera]);

  useEffect(() => {
    const down = (e) => {
      keys.current[e.code] = true;
      if (e.code === 'KeyC' && walkStage === 'flat') {
        setIsSitting(!useAppStore.getState().isSitting);
      }
      if (e.code === 'Escape' && document.pointerLockElement) {
        document.exitPointerLock?.();
      }
    };
    const up = (e) => { keys.current[e.code] = false; };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [walkStage, setIsSitting]);

  useEffect(() => {
    doorOpenRef.current = walkStage === 'flat';
    if (walkStage === 'lobby') {
      camera.position.set(16.2, 1.65, -24.5);
      camera.lookAt(14.5, 1.5, -28.5);
    } else if (walkStage === 'lift') {
      setLiftFloor(0);
      const lz = liftChoice === 1 ? -27.5 : -29.8;
      camera.position.set(13.3, 1.65, lz);
      camera.lookAt(14.2, 1.5, lz);
    } else if (walkStage === 'door') {
      camera.position.set(0.95, 1.6, -3.6);
      camera.lookAt(0.95, 1.5, -2.0);
    } else if (walkStage === 'flat') {
      camera.position.set(0.0, 1.6, 1.4);
      camera.lookAt(0.0, 1.2, -1.5);
    }
  }, [walkStage, liftChoice, camera]);

  useEffect(() => {
    if (!activeRoom || walkStage !== 'flat') return;
    const rm = ROOM_SHORTCUTS.find((r) => r.id === activeRoom);
    if (rm) {
      camera.position.set(...rm.pos);
      camera.lookAt(...rm.lookAt);
      setActiveRoom(null);
    }
  }, [activeRoom, walkStage, camera, setActiveRoom]);

  // Clean timer + separate effect for arrival (avoids React setState-during-render warning)
  useEffect(() => {
    if (walkStage !== 'lift') return undefined;
    const timer = setInterval(() => {
      setLiftFloor((f) => (f < targetFloor ? f + 1 : f));
    }, 600);
    return () => clearInterval(timer);
  }, [walkStage, targetFloor]);

  useEffect(() => {
    if (walkStage === 'lift' && liftFloor >= targetFloor) {
      setWalkStage('door');
    }
  }, [walkStage, liftFloor, targetFloor, setWalkStage]);

  useFrame((_, delta) => {
    [1, 2].forEach((idx) => {
      const dL = lobbyGltf.scene.getObjectByName(`Lift_${idx}_Door_L`);
      const dR = lobbyGltf.scene.getObjectByName(`Lift_${idx}_Door_R`);
      const baseZ = idx === 1 ? -27.5 : -29.8;
      if (dL && dR) {
        const open = walkStage === 'lobby' && liftChoice === idx ? 0.45 : 0.0;
        dL.position.z = THREE.MathUtils.lerp(dL.position.z, baseZ + 0.25 + open, Math.min(1, delta * 4));
        dR.position.z = THREE.MathUtils.lerp(dR.position.z, baseZ - 0.25 - open, Math.min(1, delta * 4));
      }
    });

    const flatDoor = flatGltf.scene.getObjectByName('door_L1_MainEntrance_Panel');
    if (flatDoor) {
      const targetRot = doorOpenRef.current ? -Math.PI / 2.2 : 0;
      flatDoor.rotation.y = THREE.MathUtils.lerp(flatDoor.rotation.y, targetRot, Math.min(1, delta * 5));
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
      {walkStage === 'lobby' || walkStage === 'lift' ? (
        <group>
          <primitive object={lobbyGltf.scene} />
          <Html position={[14.2, 2.3, -28.4]} center>
            <div className="hud-pill" style={{ padding: '10px 14px', fontSize: 12, textAlign: 'center' }}>
              {walkStage === 'lobby' ? (
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <button type="button" className="btn primary" onClick={() => { setLiftChoice(1); setWalkStage('lift'); }}>
                    Take Lift 1 → Floor {targetFloor}
                  </button>
                  <button type="button" className="btn" onClick={() => { setLiftChoice(2); setWalkStage('lift'); }}>
                    Take Lift 2 → Floor {targetFloor}
                  </button>
                </div>
              ) : (
                <div>
                  Lift {liftChoice} Riding — Floor <strong>{liftFloor}</strong> / {targetFloor}{' '}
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

import * as THREE from 'three';

const THEME_COLORS = {
  walnut: { wall: '#ede6d6', floor: '#dbd6ca', wood: '#593821', fabric: '#527a9e' },
  oak: { wall: '#f2f2f0', floor: '#e6e4dc', wood: '#b89c78', fabric: '#9e9991' },
  emerald: { wall: '#ebe9e0', floor: '#e0ded6', wood: '#382417', fabric: '#124733' },
};

const materialCache = new Map();

function getThemeMats(theme) {
  if (materialCache.has(theme)) return materialCache.get(theme);
  const t = THEME_COLORS[theme] || THEME_COLORS.walnut;
  const set = {
    wall: new THREE.MeshStandardMaterial({ color: t.wall, roughness: 0.75 }),
    floor: new THREE.MeshStandardMaterial({ color: t.floor, roughness: 0.25 }),
    wood: new THREE.MeshStandardMaterial({ color: t.wood, roughness: 0.45 }),
    fabric: new THREE.MeshStandardMaterial({ color: t.fabric, roughness: 0.85 }),
    bare: new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.9 }),
  };
  materialCache.set(theme, set);
  return set;
}

export function applyFlatThemeAndFinish(scene, finish, theme, showCeilings) {
  const mats = getThemeMats(theme);
  scene.traverse((obj) => {
    if (!obj.isMesh) return;
    const n = obj.name;
    if (n.startsWith('col_')) {
      obj.visible = false;
      return;
    }
    if (n.endsWith('_Ceiling')) {
      obj.visible = showCeilings;
      return;
    }
    const isFurn = n.startsWith('furn_') || n.startsWith('kit_') || n.startsWith('bath_');
    obj.visible = isFurn ? finish === 'furnished' : true;

    if (!obj.userData.origMat) obj.userData.origMat = obj.material;
    if (finish === 'bare') {
      obj.material = mats.bare;
      return;
    }
    if (n.includes('_Wall_')) obj.material = mats.wall;
    else if (n.endsWith('_Floor') && !n.includes('Balcony') && !n.includes('Foyer')) obj.material = mats.floor;
    else if (n.includes('Sofa_Seat') || n.includes('Sofa_Back') || n.includes('Sofa_Arm') || n.includes('Sofa_Chaise')) obj.material = mats.fabric;
    else if (n.includes('Plinth') || n.includes('TVConsole_Body') || n.includes('Dining_Top') || n.includes('BaseCabinets')) obj.material = mats.wood;
    else obj.material = obj.userData.origMat;
  });
}

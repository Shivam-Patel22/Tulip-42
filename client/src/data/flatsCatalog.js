// Verified 42-flat catalog & Sheet 08 room camera/label points for Tulip 42.

export const ROOM_SHORTCUTS = [
  { id: 'Drawing', label: 'Drawing', size: "10'3\" × 17'3\"", pos: [0.0, 1.55, 1.4], lookAt: [0.0, 1.0, -1.5] },
  { id: 'Dining', label: 'Dining', size: "10'6\" × 13'6\"", pos: [-2.0, 1.55, -1.6], lookAt: [-3.5, 1.0, -2.2] },
  { id: 'Balcony', label: 'Balcony', size: "10'6\" × 4'3\"", pos: [0.0, 1.55, 3.3], lookAt: [0.0, 1.2, 4.5] },
  { id: 'Kitchen', label: 'Kitchen', size: "10'6\" × 13'6\"", pos: [-3.8, 1.55, -2.1], lookAt: [-4.2, 1.0, -3.5] },
  { id: 'Bedroom 1', label: 'Bedroom 1', size: "10'0\" × 10'0\"", pos: [-2.4, 1.55, 0.2], lookAt: [-3.2, 0.8, 1.8] },
  { id: 'Bedroom 2', label: 'Bedroom 2', size: "10'6\" × 12'3\"", pos: [-7.0, 1.55, 0.2], lookAt: [-9.2, 0.8, 0.3] },
  { id: 'Toilet 2', label: 'Toilet 2', size: "4'0\" × 7'0\"", pos: [-9.5, 1.55, -1.8], lookAt: [-9.5, 0.8, -3.0] },
  { id: 'General toilet', label: 'General toilet', size: "4'6\" × 7'0\"", pos: [-5.6, 1.55, -0.2], lookAt: [-5.6, 0.8, 1.2] },
];

export const TOPVIEW_LABELS = [
  { name: 'Drawing', size: "10'3\" × 17'3\"", pos: [0.0, 2.2, 0.0] },
  { name: 'Balcony', size: "10'6\" × 4'3\"", pos: [0.1, 2.2, 3.4] },
  { name: 'Kitchen & Dining', size: "10'6\" × 13'6\"", pos: [-3.6, 2.2, -2.1] },
  { name: 'Bedroom 1', size: "10'0\" × 10'0\"", pos: [-3.2, 2.2, 1.1] },
  { name: 'Bedroom 2', size: "10'6\" × 12'3\"", pos: [-8.3, 2.2, 0.3] },
  { name: 'G.Toilet', size: "4'6\" × 7'0\"", pos: [-5.6, 2.2, 0.5] },
  { name: 'Toilet 2', size: "4'0\" × 7'0\"", pos: [-9.5, 2.2, -2.5] },
  { name: 'Utility', size: "5'0\" × 8'9\"", pos: [-6.6, 2.2, -2.4] },
  { name: 'Store', size: "3'9\" × 6'6\"", pos: [-0.8, 2.2, -3.8] },
];

const SLOTS = [
  { wing: 'A', position: '01', facing: 'East', layout: 'L1' },
  { wing: 'A', position: '02', facing: 'West', layout: 'L3' },
  { wing: 'A', position: '03', facing: 'North', layout: 'L3' },
  { wing: 'B', position: '01', facing: 'East', layout: 'L2' },
  { wing: 'B', position: '02', facing: 'East', layout: 'L3' },
  { wing: 'B', position: '03', facing: 'East', layout: 'L3' },
];

export const FALLBACK_FLATS = [];
for (let floor = 1; floor <= 7; floor += 1) {
  for (const s of SLOTS) {
    FALLBACK_FLATS.push({
      number: `${s.wing}-${floor}${s.position}`,
      wing: s.wing,
      floor,
      position: s.position,
      facing: s.facing,
      layout: s.layout,
      rooms: TOPVIEW_LABELS.map((r) => ({ name: r.name, size: r.size })),
      areaSqft: null,
      price: null,
      status: null,
    });
  }
}

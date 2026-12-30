// Verified 42-flat catalog from All Floor Plans.pdf (Sheets 02, 03, 08).
// areaSqft, price, and status remain null ("On request") until client-confirmed.

const ROOMS_BY_LAYOUT = {
  L1: [
    { name: 'Drawing', size: "10'3\" × 17'3\"" },
    { name: 'Balcony', size: "10'6\" × 4'3\"" },
    { name: 'Kitchen & Dining', size: "10'6\" × 13'6\"" },
    { name: 'Bedroom 1', size: "10'0\" × 10'0\"" },
    { name: 'Bedroom 2', size: "10'6\" × 12'3\"" },
    { name: 'Toilet 2', size: "4'0\" × 7'0\"" },
    { name: 'General toilet', size: "4'6\" × 7'0\"" },
    { name: 'Utility', size: "5'0\" × 8'9\"" },
    { name: 'Store', size: "3'9\" × 6'6\"" },
  ],
  L2: [
    { name: 'Drawing', size: "16'3\" × 10'0\"" },
    { name: 'Balcony', size: "10'0\" × 4'0\"" },
    { name: 'Kitchen', size: "7'3\" × 10'0\"" },
    { name: 'Dining', size: "8'3\" × 7'6\"" },
    { name: 'Bedroom 1', size: "10'0\" × 10'0\"" },
    { name: 'Bedroom 2', size: "13'6\" × 10'0\"" },
    { name: 'Toilet 2', size: "4'9\" × 6'6\"" },
    { name: 'General toilet', size: "4'9\" × 7'9\"" },
    { name: 'Store', size: "5'3\" × 4'9\"" },
  ],
  L3: [
    { name: 'Drawing', size: "10'0\" × 16'3\"" },
    { name: 'Balcony', size: "10'0\" × 4'0\"" },
    { name: 'Kitchen', size: "10'0\" × 7'0\"" },
    { name: 'Dining', size: "7'6\" × 8'3\"" },
    { name: 'Bedroom 1', size: "10'0\" × 10'0\"" },
    { name: 'Bedroom 2', size: "10'0\" × 13'6\"" },
    { name: 'Toilet 2', size: "4'9\" × 6'6\"" },
    { name: 'General toilet', size: "4'9\" × 7'9\"" },
    { name: 'Utility', size: "5'3\" × 6'6\"" },
  ],
};

const SLOTS = [
  { wing: 'A', position: '01', facing: 'East', layout: 'L1' },
  { wing: 'A', position: '02', facing: 'West', layout: 'L3' },
  { wing: 'A', position: '03', facing: 'North', layout: 'L3' },
  { wing: 'B', position: '01', facing: 'East', layout: 'L2' },
  { wing: 'B', position: '02', facing: 'East', layout: 'L3' },
  { wing: 'B', position: '03', facing: 'East', layout: 'L3' },
];

export const INITIAL_FLATS = [];
for (let floor = 1; floor <= 7; floor += 1) {
  for (const slot of SLOTS) {
    INITIAL_FLATS.push({
      number: `${slot.wing}-${floor}${slot.position}`,
      wing: slot.wing,
      floor,
      position: slot.position,
      facing: slot.facing,
      layout: slot.layout,
      rooms: ROOMS_BY_LAYOUT[slot.layout],
      areaSqft: null,
      price: null,
      status: null,
    });
  }
}

// Control points for the procedurally generated circulatory route.
// The whole double circulation is ONE closed centreline: every red blood cell
// that leaves the right ventricle eventually returns to the right atrium.
// Each control point carries smoothly-interpolated properties so that the
// geometry, colours and heartbeat behaviour blend without seams.
//
//   r      lumen radius (world units). NOT TO SCALE – see scale notes in content.
//   region anatomical environment this segment (cp -> cp+1) belongs to
//   atr/ven/art  how strongly the wall moves with atrial contraction,
//                ventricular contraction and the arterial pressure pulse
//   v      illustrative blood speed (units / s)
//   rough  depth of muscular ridges (trabeculae / pectinate muscles)
//   col    wall colour
//   valve  a valve sits exactly at this control point

const VEIN = 0x5c2230, VC = 0x5f2029, ATRIUM = 0x7d2b30, RVW = 0x86302f, PAW = 0x9c4048;
const LUNGW = 0xd27c8a, PVW = 0xa63a40, LAW = 0x8f2f31, LVW = 0x8a2a2a, AOW = 0xb5505a, CAPW = 0xc8707c;

const cp = (p, r, region, o = {}) => ({
  p, r, region,
  atr: o.atr || 0, ven: o.ven || 0, art: o.art || 0,
  v: o.v ?? 3, rough: o.rough ?? 0.02, col: o.col, valve: o.valve || null
});

export const MAIN_REGIONS = ['vein', 'vc', 'ra', 'rv', 'pa', 'lung', 'pv', 'la', 'lv', 'aorta', 'syscap'];

export const MAIN_CPS = [
  // 0-3  systemic vein draining the body capillary bed (with a venous valve at cp3)
  cp([-11, -1, -70], 1.3, 'vein', { v: 2.2, col: VEIN }),
  cp([-14, -1, -64], 2.2, 'vein', { v: 3, col: VEIN }),
  cp([-15, 0, -57], 2.4, 'vein', { v: 3, col: VEIN }),
  cp([-15, 1, -51], 2.0, 'vein', { v: 3.2, col: VEIN, valve: 'venous' }),
  // 4-6  vena cava
  cp([-14, 2, -44], 3.2, 'vc', { v: 3.4, col: VC }),
  cp([-16, 3, -35], 3.4, 'vc', { v: 3.4, col: VC }),
  cp([-15, 2, -27], 3.4, 'vc', { v: 3.4, col: VC }),
  // 7-9  right atrium
  cp([-14, 1, -21], 4.6, 'ra', { atr: 0.4, v: 2.6, rough: 0.05, col: ATRIUM }),
  cp([-13, 0, -14.5], 7.0, 'ra', { atr: 1, v: 2.2, rough: 0.10, col: ATRIUM }),
  cp([-13, -1, -8.5], 6.4, 'ra', { atr: 1, v: 2.4, rough: 0.10, col: ATRIUM }),
  // 10   tricuspid valve, 11-13 right ventricle
  cp([-13, -2, -3], 3.7, 'rv', { atr: 0.3, ven: 0.3, v: 3, rough: 0.04, col: RVW, valve: 'tricuspid' }),
  cp([-13, -3, 3], 7.0, 'rv', { ven: 1, v: 2.6, rough: 0.15, col: RVW }),
  cp([-12, -2, 9], 7.0, 'rv', { ven: 1, v: 2.8, rough: 0.15, col: RVW }),
  cp([-13, 0, 14], 4.4, 'rv', { ven: 0.5, v: 3.4, rough: 0.07, col: RVW }),
  // 14   pulmonary valve, 15-18 pulmonary artery
  cp([-13, 2, 18.5], 3.0, 'pa', { ven: 0.1, art: 0.3, v: 5, rough: 0.02, col: PAW, valve: 'pulmonary' }),
  cp([-14, 4, 25], 3.6, 'pa', { art: 1, v: 5, col: PAW }),
  cp([-16, 5, 34], 3.6, 'pa', { art: 0.9, v: 5, col: PAW }),
  cp([-14, 4, 43], 3.3, 'pa', { art: 0.7, v: 4.6, col: PAW }),
  cp([-12, 3, 50], 2.6, 'pa', { art: 0.4, v: 4, col: PAW }),
  // 19-24 arteriole -> pulmonary capillary wrapped by alveoli -> venule
  cp([-10, 2, 56], 1.35, 'lung', { art: 0.1, v: 2.4, col: 0xb35a68 }),
  cp([-7, 1, 61], 0.8, 'lung', { v: 1.3, col: LUNGW }),
  cp([-3, 2, 64.5], 0.75, 'lung', { v: 1.2, col: LUNGW }),
  cp([1, 0, 66], 0.75, 'lung', { v: 1.2, col: LUNGW }),
  cp([5, 2, 64], 0.75, 'lung', { v: 1.2, col: LUNGW }),
  cp([8, 1, 60], 0.85, 'lung', { v: 1.4, col: LUNGW }),
  // 25-29 pulmonary vein
  cp([10, 2, 55], 1.5, 'pv', { v: 2.6, col: 0xb24a50 }),
  cp([12, 3, 49], 2.6, 'pv', { v: 3.6, col: PVW }),
  cp([14, 4, 41], 3.0, 'pv', { v: 3.8, col: PVW }),
  cp([15, 3, 33], 3.1, 'pv', { v: 3.8, col: PVW }),
  cp([14, 2, 25.5], 3.2, 'pv', { v: 3.6, col: PVW }),
  // 30-32 left atrium
  cp([13, 1, 19.5], 4.3, 'la', { atr: 0.4, v: 2.6, rough: 0.04, col: LAW }),
  cp([13, 0, 14], 6.2, 'la', { atr: 1, v: 2.2, rough: 0.08, col: LAW }),
  cp([13, -1, 9], 5.8, 'la', { atr: 1, v: 2.4, rough: 0.08, col: LAW }),
  // 33   bicuspid (mitral) valve, 34-36 left ventricle
  cp([13, -2, 3.5], 3.6, 'lv', { atr: 0.3, ven: 0.3, v: 3, rough: 0.04, col: LVW, valve: 'bicuspid' }),
  cp([13, -3, -2.5], 6.4, 'lv', { ven: 1, v: 2.6, rough: 0.17, col: LVW }),
  cp([12, -2, -8.5], 6.4, 'lv', { ven: 1, v: 2.8, rough: 0.17, col: LVW }),
  cp([13, 0, -13], 4.2, 'lv', { ven: 0.5, v: 3.6, rough: 0.07, col: LVW }),
  // 37   aortic valve, 38-43 aorta (rising arch then descending)
  cp([13, 2, -17.5], 3.3, 'aorta', { ven: 0.1, art: 0.3, v: 6, rough: 0.02, col: AOW, valve: 'aortic' }),
  cp([13, 5, -22], 4.0, 'aorta', { art: 1, v: 6, col: AOW }),
  cp([12, 11, -28], 4.0, 'aorta', { art: 1, v: 6, col: AOW }),
  cp([10, 15, -36], 4.0, 'aorta', { art: 0.9, v: 6, col: AOW }),
  cp([11, 12, -45], 3.8, 'aorta', { art: 0.7, v: 5.6, col: AOW }),
  cp([13, 6, -52], 3.5, 'aorta', { art: 0.5, v: 5, col: AOW }),
  cp([14, 2, -59], 2.8, 'aorta', { art: 0.3, v: 4.2, col: AOW }),
  // 44-49 arteriole -> systemic capillary among muscle cells -> venule
  cp([12, 1, -65], 1.35, 'syscap', { art: 0.1, v: 2.4, col: 0xb85d68 }),
  cp([8, 0, -70], 0.8, 'syscap', { v: 1.3, col: CAPW }),
  cp([4, 1, -73], 0.75, 'syscap', { v: 1.2, col: CAPW }),
  cp([0, -1, -74.5], 0.75, 'syscap', { v: 1.2, col: CAPW }),
  cp([-4, 0, -74], 0.75, 'syscap', { v: 1.2, col: CAPW }),
  cp([-8, -1, -73], 0.85, 'syscap', { v: 1.4, col: 0xb05a68 })
];

// Index ranges (control points) that use translucent capillary walls.
export const TRANSLUCENT_RANGES = [[19.7, 24.3], [44.7, 49.3]];

// Coronary artery: branches from the aortic root (just above the aortic valve)
// and runs over the surface of the heart into the cardiac muscle.
export const CORONARY_JUNCTION_CPF = 37.45;
export const CORONARY_FIXED = [
  cp([22.5, 3.5, -20], 1.55, 'coronary', { art: 0.3, v: 3.4, col: AOW }),
  cp([25.5, 1.5, -15.5], 1.5, 'coronary', { art: 0.2, v: 3.2, col: AOW }),
  cp([26.5, 0, -10.5], 1.45, 'coronary', { art: 0.1, v: 3, col: 0xb24d56 }),
  cp([26.5, -2, -5.5], 1.4, 'coronary', { v: 3, col: 0xb24d56 }),
  cp([25.5, -4, -0.5], 1.05, 'myo', { v: 2, col: 0xa8505c }),
  cp([24.5, -5, 3], 0.8, 'myo', { v: 1.3, col: 0xc06a78 }),
  cp([23.8, -5.8, 5.6], 0.6, 'myo', { v: 1.0, col: 0xc06a78 })
];
// plaque occupies this fraction range of the coronary length
export const PLAQUE_RANGE = [0.40, 0.60];

export const VALVE_INFO = {
  venous: { leaves: 2, kind: 'venous', name: 'Valve in a vein' },
  tricuspid: { leaves: 3, kind: 'av', name: 'Tricuspid valve' },
  pulmonary: { leaves: 3, kind: 'sl', name: 'Pulmonary valve' },
  bicuspid: { leaves: 2, kind: 'av', name: 'Bicuspid (mitral) valve' },
  aortic: { leaves: 3, kind: 'sl', name: 'Aortic valve' }
};

export { cp };

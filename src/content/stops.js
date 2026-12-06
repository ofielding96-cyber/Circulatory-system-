// Twelve anatomical environments ("stops"), grouped into nine checkpoints.
// cp = control-point position on the route (see world/pathData.js).
// zone = range of the route that counts as being "in" this stop.

export const STOPS = [
  { id: 'vein', checkpoint: 'c1', name: 'Vein in the leg', tube: 'main', cp: 1.05, lookCp: 2.4, zone: [0, 3.55] },
  { id: 'vc', checkpoint: 'c1', name: 'Vena cava', tube: 'main', cp: 4.35, lookCp: 6.4, zone: [3.55, 7] },
  { id: 'ra', checkpoint: 'c2', name: 'Right atrium', tube: 'main', cp: 7.75, lookCp: 10, zone: [7, 10] },
  { id: 'rv', checkpoint: 'c3', name: 'Right ventricle', tube: 'main', cp: 11.2, lookCp: 14, zone: [10, 14] },
  { id: 'pa', checkpoint: 'c4', name: 'Pulmonary artery', tube: 'main', cp: 15.0, lookCp: 16.6, zone: [14, 19] },
  { id: 'lung', checkpoint: 'c5', name: 'Pulmonary capillaries & alveoli', tube: 'main', cp: 21.0, lookCp: 21.8, zone: [19, 25] },
  { id: 'pv', checkpoint: 'c6', name: 'Pulmonary vein', tube: 'main', cp: 27.0, lookCp: 28.2, zone: [25, 30] },
  { id: 'la', checkpoint: 'c6', name: 'Left atrium', tube: 'main', cp: 30.6, lookCp: 33, zone: [30, 33] },
  { id: 'lv', checkpoint: 'c7', name: 'Left ventricle', tube: 'main', cp: 34.0, lookCp: 37, zone: [33, 37] },
  { id: 'aorta', checkpoint: 'c8', name: 'Aorta', tube: 'main', cp: 38.25, lookCp: 39.2, zone: [37, 44] },
  { id: 'coronary', checkpoint: 'c8', name: 'Coronary artery', tube: 'cor', cp: 2.35, lookCp: 3.3, zone: [0, 9] },
  { id: 'syscap', checkpoint: 'c9', name: 'Body capillaries & tissues', tube: 'main', cp: 46.0, lookCp: 46.8, zone: [44, 50] }
];

export const CHECKPOINTS = [
  { id: 'c1', n: 1, title: 'Leg vein & vena cava', stops: ['vein', 'vc'], circuit: 'Systemic (returning)',
    brief: 'You have been injected into a vein in the leg. Blood here has given up much of its oxygen to body cells and is at low pressure. Watch the valves, then join the vena cava – the large vein that returns blood to the heart.',
    focus: 'Veins, valves that prevent backflow, and the components of blood.' },
  { id: 'c2', n: 2, title: 'Right atrium', stops: ['ra'], circuit: 'Heart – right side',
    brief: 'The first chamber of the heart. Watch the thin atrial walls squeeze and look for the cells that set the pace of every heartbeat.',
    focus: 'Atria, the pacemaker and atrioventricular valves.' },
  { id: 'c3', n: 3, title: 'Right ventricle', stops: ['rv'], circuit: 'Heart – right side',
    brief: 'A powerful pumping chamber. Notice the muscular ridges and the cords holding the valve flaps.',
    focus: 'Ventricles, valves and the start of the pulmonary circuit.' },
  { id: 'c4', n: 4, title: 'Pulmonary artery', stops: ['pa'], circuit: 'Pulmonary',
    brief: 'Blood surges with each beat on its way to the lungs. This artery carries deoxygenated blood – a key exam fact.',
    focus: 'Arteries and the double circulatory system.' },
  { id: 'c5', n: 5, title: 'Lungs: capillaries & alveoli', stops: ['lung'], circuit: 'Pulmonary',
    brief: 'You are squeezed into a capillary so narrow that red blood cells pass in single file. Air sacs press against the vessel wall.',
    focus: 'Gas exchange, diffusion and adaptations of the alveoli.' },
  { id: 'c6', n: 6, title: 'Pulmonary vein & left atrium', stops: ['pv', 'la'], circuit: 'Pulmonary (returning) → heart',
    brief: 'Bright red, oxygenated blood flows back to the heart. A vein that carries oxygenated blood? Investigate why.',
    focus: 'Defining arteries and veins correctly.' },
  { id: 'c7', n: 7, title: 'Left ventricle', stops: ['lv'], circuit: 'Heart – left side',
    brief: 'The most muscular chamber of the heart. Feel the force as it contracts.',
    focus: 'Wall thickness, the septum and the valve into the aorta.', investigation: 'A' },
  { id: 'c8', n: 8, title: 'Aorta & coronary artery', stops: ['aorta', 'coronary'], circuit: 'Systemic',
    brief: 'The largest artery. Just above the aortic valve, a side branch supplies the heart muscle itself – and here it is diseased.',
    focus: 'Arteries, coronary circulation and coronary heart disease.', investigation: 'C' },
  { id: 'c9', n: 9, title: 'Body capillaries & tissues', stops: ['syscap'], circuit: 'Systemic',
    brief: 'Deep in a muscle. Oxygen and glucose leave the blood; carbon dioxide enters. Then the journey begins again.',
    focus: 'Capillaries, diffusion and comparing blood vessels.', investigation: 'B' }
];

export const stopIndex = (id) => STOPS.findIndex(s => s.id === id);
export const checkpointOf = (stopId) => CHECKPOINTS.find(c => c.stops.includes(stopId));

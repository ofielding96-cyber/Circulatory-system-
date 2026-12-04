// Expedition lengths, built from the same stops, hotspots and tasks.
// Express keeps the essential route and the key ideas; Core adds every
// environment, all hotspots and the checkpoint challenges; Full is everything,
// including the investigations and all exam practice.

export const EXPEDITIONS = {
  express: {
    id: 'express', name: 'Express', time: '15–20 minutes',
    desc: 'The essential route through the heart, lungs and body, with the key ideas and three field tasks.',
    stops: ['vc', 'ra', 'rv', 'pa', 'lung', 'pv', 'lv', 'aorta', 'syscap'],
    hotspots: ['h_vena_cava', 'h_rbc', 'h_pacemaker', 'h_tricuspid', 'h_rv', 'h_pa', 'h_alveolus', 'h_gas_exchange', 'h_pv',
      'h_lv_wall', 'h_septum', 'h_aorta', 'h_coronary_opening', 'h_sys_cap', 'h_diffusion_tissue'],
    fieldTasks: ['ft_pacemaker', 'ft_flow', 'ft_capillary'],
    challenges: false, investigations: [], exam: []
  },
  core: {
    id: 'core', name: 'Core', time: '35–45 minutes',
    desc: 'All 12 environments, every hotspot, the six field tasks and the checkpoint challenges, plus two exam practice sections.',
    stops: null, hotspots: null,
    fieldTasks: ['ft_valve', 'ft_pacemaker', 'ft_wall', 'ft_flow', 'ft_coronary', 'ft_capillary'],
    challenges: true, investigations: [], exam: ['A. Multiple choice', 'B. Sequencing blood flow']
  },
  full: {
    id: 'full', name: 'Full', time: '60–90 minutes (can be split over lessons)',
    desc: 'Everything in Core, plus the three investigations and all six exam practice sections, including the 6-mark question.',
    stops: null, hotspots: null,
    fieldTasks: ['ft_valve', 'ft_pacemaker', 'ft_wall', 'ft_flow', 'ft_coronary', 'ft_capillary'],
    challenges: true, investigations: ['A', 'B', 'C'], exam: 'all'
  }
};

export const expeditionOf = (d) => EXPEDITIONS[d && d.expedition] || EXPEDITIONS.core;

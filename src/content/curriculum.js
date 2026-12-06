// Curriculum classification (AQA GCSE Biology 8461) used across all content.
//
//   core    – GCSE Core: required for both Foundation and Higher Tier pupils.
//   higher  – GCSE Higher Tier only. AQA marks no statement in 4.2.2.2–4.2.2.4
//             as Higher Tier, so nothing in this expedition uses it; it exists
//             so the system is consistent with other Biology Expeditions.
//   support – Supporting scientific context: accurate and helpful for
//             understanding, but does not need to be memorised.
//   beyond  – Beyond GCSE: optional enrichment.
//
// Classification is applied to individual learning points and questions, not
// just whole hotspots: a hotspot about a named valve can be "support" (the
// name) while its question about preventing backflow is "core".

export const LEVELS = {
  core: { label: 'GCSE Core', short: 'Core', desc: 'Required knowledge for all GCSE pupils (Foundation and Higher Tier).' },
  higher: { label: 'GCSE Higher Tier', short: 'Higher', desc: 'Required for Higher Tier only.' },
  support: { label: 'Supporting context', short: 'Context', desc: 'Accurate background that helps you understand the required ideas. You do not need to memorise it.' },
  beyond: { label: 'Beyond GCSE', short: 'Beyond', desc: 'Optional enrichment beyond the GCSE specification.' }
};

// Specification statements covered by this expedition (short references).
export const SPEC = {
  '4.2.2.2a': 'Structure and functioning of the heart (double circulation; right ventricle to lungs, left ventricle to body)',
  '4.2.2.2b': 'Blood vessels associated with the heart: aorta, vena cava, pulmonary artery, pulmonary vein, coronary arteries',
  '4.2.2.2c': 'Lungs: trachea, bronchi, alveoli, capillary network; adaptations for gas exchange',
  '4.2.2.2d': 'Natural pacemaker in the right atrium; artificial pacemakers',
  '4.2.2.2e': 'Arteries, veins and capillaries: structure related to function',
  '4.2.2.2f': 'Rate calculations for blood flow (MS 1a, 1c)',
  '4.2.2.3a': 'Blood is a tissue: plasma with red cells, white cells and platelets suspended in it',
  '4.2.2.3b': 'Functions of each blood component',
  '4.2.2.3c': 'Recognise blood cells in a photograph or diagram; adaptations to function (WS 3.5)',
  '4.2.2.3d': 'Evaluate risks related to use of blood products (WS 1.5)',
  '4.2.2.4a': 'Coronary heart disease: fatty material narrows coronary arteries, reducing blood flow and oxygen to heart muscle',
  '4.2.2.4b': 'Stents and statins',
  '4.2.2.4c': 'Faulty valves (cannot open fully / leak), consequences; biological or mechanical replacement valves',
  '4.2.2.4d': 'Heart failure: donor heart or heart and lungs transplant; artificial hearts',
  '4.2.2.4e': 'Evaluate advantages and disadvantages of drugs, mechanical devices or transplant (WS 1.3, 1.4)',
  '4.2.2.6': 'Supporting link: effects of diet, smoking and exercise on cardiovascular disease; risk factors and correlation (MS 2c, 2g, 4a)'
};

export const levelOf = (x, fallback = 'core') => (x && x.level) || fallback;

/** true if a learning point / question counts towards GCSE completion */
export const countsForGcse = (level) => level === 'core' || level === 'higher' || level === 'support';

/** curriculum pathways (independent of Express / Core / Full lengths) */
export const PATHWAYS = {
  gcse: { id: 'gcse', name: 'GCSE Expedition', desc: 'All the required GCSE knowledge and assessments, for Foundation and Higher Tier. Optional extra anatomy is hidden.' },
  advanced: { id: 'advanced', name: 'Advanced Exploration', desc: 'Everything in the GCSE Expedition, plus optional detailed heart anatomy marked “Beyond GCSE”. The extras never count against your progress or scores.' }
};
export const pathwayOf = (d) => PATHWAYS[d && d.pathway] || PATHWAYS.gcse;

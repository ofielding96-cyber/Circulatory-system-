// Literacy support for the field journal: syllable breakdowns, sentence
// starters and expandable "help me explain" ideas for each checkpoint.

export const SYLLABLES = {
  'aerobic respiration': 'aer·o·bic res·pi·ra·tion', 'alveolus': 'al·ve·o·lus', 'aorta': 'ay·or·ta', 'artery': 'ar·ter·y',
  'atrioventricular valve': 'ay·tree·o·ven·tric·u·lar valve', 'atrium': 'ay·tree·um', 'biconcave': 'bi·con·cave',
  'capillary': 'ca·pil·lar·y', 'cardiac muscle': 'car·di·ac mus·cle', 'cholesterol': 'cho·les·ter·ol',
  'concentration gradient': 'con·cen·tra·tion gra·di·ent', 'coronary artery': 'cor·on·ar·y ar·ter·y',
  'coronary heart disease': 'cor·on·ar·y heart dis·ease', 'deoxygenated': 'de·ox·y·gen·at·ed', 'diffusion': 'dif·fu·sion',
  'double circulatory system': 'dou·ble cir·cu·la·tor·y sys·tem', 'haemoglobin': 'hae·mo·glo·bin', 'lumen': 'loo·men',
  'oxygenated': 'ox·y·gen·at·ed', 'oxyhaemoglobin': 'ox·y·hae·mo·glo·bin', 'pacemaker': 'pace·mak·er', 'pathogen': 'path·o·gen',
  'phagocytosis': 'phag·o·cy·to·sis', 'plasma': 'plas·ma', 'platelet': 'plate·let', 'pulmonary artery': 'pul·mon·ar·y ar·ter·y',
  'pulmonary circulation': 'pul·mon·ar·y cir·cu·la·tion', 'pulmonary vein': 'pul·mon·ar·y vein', 'semilunar valve': 'sem·i·loo·nar valve',
  'septum': 'sep·tum', 'statin': 'stat·in', 'systemic circulation': 'sys·tem·ic cir·cu·la·tion', 'vena cava': 'vee·na kay·va',
  'ventricle': 'ven·tri·cle', 'endothelium': 'en·do·thee·li·um', 'chordae tendineae': 'cor·dee ten·din·ee·ee',
  'anticoagulant': 'an·ti·co·ag·u·lant', 'immunosuppressant': 'im·mu·no·sup·press·ant', 'transplant': 'trans·plant', 'micrograph': 'mi·cro·graph',
  'cardiovascular disease': 'car·di·o·vas·cu·lar dis·ease', 'correlation': 'cor·re·la·tion', 'causation': 'cau·sa·tion', 'rejection': 're·jec·tion',
  'stenosis': 'ste·no·sis', 'regurgitation': 're·gur·gi·ta·tion'
};

export const OBS_HELP = {
  c1: { starters: ['The vein wall was…', 'The valve opened when…', 'The valve closed when…', 'This prevents…'],
    ideas: ['Veins carry blood towards the heart at low pressure.', 'Many veins, especially in the legs, have valves that prevent backflow.', 'Squeezing by the surrounding muscles helps push blood towards the heart.', 'The vena cava is the largest vein and returns blood to the right atrium.'] },
  c2: { starters: ['The atrium wall was…', 'I found the pacemaker cells in…', 'They control…'],
    ideas: ['The atria have thinner walls than the ventricles because they only need to push blood into the ventricles, which needs much less pressure.', 'A group of cells in the right atrium wall acts as the natural pacemaker and controls the resting heart rate.'] },
  c3: { starters: ['At the entrance of the ventricle, the valve…', 'When the ventricle contracted…', 'The valve into the pulmonary artery…'],
    ideas: ['The valve between the atrium and ventricle is pushed shut when the ventricle contracts, preventing backflow into the atrium.', 'The valve into the pulmonary artery is pushed open when pressure in the ventricle is higher than in the artery, then closes to stop blood flowing back.', 'Optional (Beyond GCSE): these valves are called the tricuspid and pulmonary valves.'] },
  c4: { starters: ['With each heartbeat the wall…', 'This is an artery because…', 'The blood here is…'],
    ideas: ['Arteries carry blood away from the heart; veins carry blood towards it – whatever the oxygen content.', 'Thick, muscular and elastic walls withstand and smooth out the high pressure.'] },
  c5: { starters: ['The alveoli were arranged…', 'The capillary wall was…', 'The red blood cells changed from… to…'],
    ideas: ['Oxygen diffuses from the air in the alveoli into the blood; carbon dioxide diffuses the other way.', 'Adaptations: large surface area, thin walls (short diffusion distance), good blood supply and ventilation maintain the concentration gradient.'] },
  c6: { starters: ['Compared with the pulmonary artery, the blood here…', 'This is a vein because…'],
    ideas: ['The pulmonary vein carries oxygenated blood towards the heart, so it is a vein.', 'It returns blood to the left atrium.'] },
  c7: { starters: ['The left ventricle wall was… than the right because…', 'The septum…'],
    ideas: ['The left ventricle has a thicker muscular wall so it produces higher pressure, needed to overcome the greater resistance of the systemic circulation.', 'The septum separates the left and right sides, so oxygenated and deoxygenated blood do not mix.'] },
  c8: { starters: ['The coronary artery branches from…', 'The plaque made the lumen…', 'This means the heart muscle…'],
    ideas: ['The coronary arteries branch from the aorta and are part of the systemic circulation; they supply the heart muscle with oxygenated blood.', 'In coronary heart disease, fatty material builds up inside the coronary arteries, narrowing them and reducing the flow of blood, so less oxygen reaches the heart muscle.', 'Stents keep arteries open; statins reduce blood cholesterol, slowing the rate of fatty material deposit.', 'Only some of the blood leaving the aorta enters the coronary arteries – this stop is a side branch, not part of every cell’s route.'] },
  c9: { starters: ['The red blood cells passed through…', 'Oxygen and glucose moved from… to…', 'Carbon dioxide moved from… to…'],
    ideas: ['Capillary walls are a single layer of thin endothelial cells, giving a short diffusion distance.', 'Oxygen and glucose diffuse from the blood to the muscle cells; carbon dioxide diffuses from the cells into the blood.', 'Blood then flows into venules and veins and returns to the heart.'] }
};

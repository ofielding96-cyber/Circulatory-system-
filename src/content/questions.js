// Original AQA-style questions. AO1 = knowledge, AO2 = application, AO3 = analysis/evaluation.
const o = (t, ok, fb) => ({ t, ok: !!ok, fb });

const table = (head, rows) => `<table class="data"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

export const CHALLENGES = {
  c1: [
    { id: 'q1_1', type: 'match', ao: 'AO1', marks: 4, prompt: 'Match each component of blood to its function.',
      choices: ['Carries oxygen', 'Defends against pathogens', 'Helps blood to clot', 'Transports dissolved substances such as glucose, urea and carbon dioxide'],
      pairs: [
        { left: 'Red blood cells', answer: 'Carries oxygen' },
        { left: 'White blood cells', answer: 'Defends against pathogens' },
        { left: 'Platelets', answer: 'Helps blood to clot' },
        { left: 'Plasma', answer: 'Transports dissolved substances such as glucose, urea and carbon dioxide' }
      ] },
    { id: 'q1_2', type: 'short', ao: 'AO2', marks: 2, prompt: 'Many veins, such as those in the legs, have valves. Veins also have a wide lumen. Explain how each feature helps veins to carry out their function.',
      points: ['Valves prevent the backflow of blood (because blood in veins is at low pressure)', 'A wide lumen lets blood flow back to the heart easily / with less resistance at low pressure'] }
  ],
  c2: [
    { id: 'q2_1', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'A patient\'s heart beats irregularly because their natural pacemaker cells are not working properly. Which treatment is most suitable?',
      options: [
        o('Fitting an artificial pacemaker', true, 'Correct – an artificial pacemaker is an electrical device that corrects irregularities in heart rate.'),
        o('Fitting a stent', false, 'Stents hold narrowed arteries open; they do not affect heart rhythm.'),
        o('Taking statins', false, 'Statins lower cholesterol; they do not control heart rhythm.'),
        o('Replacing a heart valve', false, 'Valves prevent backflow; they do not control rate.')
      ] },
    { id: 'q2_2', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'A student counts 18 pulse beats in 15 seconds. What is their heart rate in beats per minute?',
      options: [
        o('72 beats per minute', true, 'Correct: 18 × (60 ÷ 15) = 18 × 4 = 72.'),
        o('18 beats per minute', false, 'That is the count in 15 seconds. Scale up to 60 seconds.'),
        o('33 beats per minute', false, 'You added 18 and 15. Multiply instead: 60 ÷ 15 = 4.'),
        o('270 beats per minute', false, 'You multiplied 18 by 15. Multiply by (60 ÷ 15) instead.')
      ] }
  ],
  c3: [
    { id: 'q3_1', type: 'order', ao: 'AO1', marks: 2, prompt: 'Put these structures in the order that blood passes through them, starting with blood returning from the body.',
      items: ['Vena cava', 'Right atrium', 'Right ventricle', 'Pulmonary artery', 'Lungs'] },
    { id: 'q3_2', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'When the right ventricle contracts, which is correct?',
      options: [
        o('The tricuspid valve closes and the pulmonary valve opens', true, 'Correct – blood is pushed into the pulmonary artery and cannot flow back into the atrium.'),
        o('The tricuspid valve opens and the pulmonary valve closes', false, 'That would push blood back into the atrium.'),
        o('Both valves open', false, 'Blood would flow back into the atrium.'),
        o('Both valves close', false, 'Blood could not leave the ventricle.')
      ] }
  ],
  c4: [
    { id: 'q4_1', type: 'mcq', ao: 'AO1', marks: 1, prompt: 'Which row correctly describes the pulmonary artery?',
      options: [
        o('Carries blood away from the heart; blood is deoxygenated', true, 'Correct.'),
        o('Carries blood away from the heart; blood is oxygenated', false, 'Blood going to the lungs has not yet picked up oxygen.'),
        o('Carries blood towards the heart; blood is deoxygenated', false, 'Towards the heart would make it a vein.'),
        o('Carries blood towards the heart; blood is oxygenated', false, 'That describes the pulmonary vein.')
      ] },
    { id: 'q4_2', type: 'short', ao: 'AO1', marks: 2, prompt: 'Describe what is meant by a double circulatory system.',
      points: ['Blood passes through the heart twice for each complete circuit of the body', 'One circuit goes to the lungs (pulmonary) and the other to the rest of the body (systemic)'] }
  ],
  c5: [
    { id: 'q5_1', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'The table shows the percentage of gases in inhaled and exhaled air. How many times greater is the percentage of carbon dioxide in exhaled air than in inhaled air?',
      figure: table(['Gas', 'Inhaled air (%)', 'Exhaled air (%)'], [['Oxygen', '21', '16'], ['Carbon dioxide', '0.04', '4'], ['Nitrogen', '78', '78']]),
      options: [
        o('100 times', true, 'Correct: 4 ÷ 0.04 = 100.'),
        o('10 times', false, 'Check the decimal places: 4 ÷ 0.04.'),
        o('3.96 times', false, '3.96 is the difference (4 − 0.04), not how many times greater.'),
        o('1000 times', false, 'Check the division: 4 ÷ 0.04.')
      ] },
    { id: 'q5_2', type: 'short', ao: 'AO2', marks: 3, prompt: 'Emphysema is a lung disease that breaks down the walls between alveoli, so there are fewer, larger air sacs. Explain why a person with emphysema becomes breathless during exercise.',
      points: ['The surface area of the alveoli is reduced', 'so less oxygen diffuses into the blood / the rate of diffusion is lower', 'so less oxygen reaches muscle cells for (aerobic) respiration, so the person breathes faster/deeper to compensate'] }
  ],
  c6: [
    { id: 'q6_1', type: 'match', ao: 'AO1', marks: 4, prompt: 'Complete the description of each blood vessel.',
      choices: ['Away from heart; deoxygenated', 'Towards heart; oxygenated', 'Away from heart; oxygenated', 'Towards heart; deoxygenated'],
      pairs: [
        { left: 'Pulmonary artery', answer: 'Away from heart; deoxygenated' },
        { left: 'Pulmonary vein', answer: 'Towards heart; oxygenated' },
        { left: 'Aorta', answer: 'Away from heart; oxygenated' },
        { left: 'Vena cava', answer: 'Towards heart; deoxygenated' }
      ] },
    { id: 'q6_2', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'A textbook diagram shows the pulmonary vein coloured red and the pulmonary artery coloured blue. What does the blue colour represent?',
      options: [
        o('A colour code for deoxygenated blood – real deoxygenated blood is dark red', true, 'Correct – blue is a diagram convention only.'),
        o('Blood that is actually blue because it lacks oxygen', false, 'Blood is never blue. Veins can look bluish through skin because of how light passes through tissue.'),
        o('Veins', false, 'The pulmonary vein is red on this diagram, so the colour is not showing vessel type.'),
        o('Blood containing carbon dioxide only', false, 'All blood contains both gases; the colour codes oxygen level.')
      ] }
  ],
  c7: [
    { id: 'q7_1', type: 'short', ao: 'AO1', marks: 3, prompt: 'Explain why the wall of the left ventricle is thicker than the wall of the right ventricle.',
      points: ['The left ventricle has more muscle, so it contracts with more force / produces higher pressure', 'because it pumps blood all around the body (a longer distance)', 'whereas the right ventricle only pumps blood to the lungs, which are close by (lower pressure avoids damaging lung capillaries)'] },
    { id: 'q7_2', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'Maximum pressure in the left ventricle is about 120 mmHg and in the right ventricle about 25 mmHg. How many times higher is the pressure in the left ventricle?',
      options: [
        o('4.8 times', true, 'Correct: 120 ÷ 25 = 4.8.'),
        o('95 times', false, '95 mmHg is the difference, not a ratio.'),
        o('0.21 times', false, 'You divided 25 by 120. Divide the larger value by the smaller.'),
        o('3 times', false, 'Check the division: 120 ÷ 25.')
      ] }
  ],
  c8: [
    { id: 'q8_1', type: 'mcq', ao: 'AO1', marks: 1, prompt: 'What causes coronary heart disease?',
      options: [
        o('Layers of fatty material build up inside the coronary arteries, narrowing them', true, 'Correct.'),
        o('The heart valves become leaky', false, 'That is a different heart problem (faulty valves).'),
        o('The pacemaker cells stop working', false, 'That affects heart rhythm.'),
        o('A pathogen infects the heart muscle', false, 'Coronary heart disease is a non-communicable disease.')
      ] },
    { id: 'q8_2', type: 'match', ao: 'AO3', marks: 4, prompt: 'Evaluate the treatments. Decide whether each statement applies to stents, statins or both.',
      choices: ['Stents', 'Statins', 'Both'],
      pairs: [
        { left: 'Works immediately to restore blood flow', answer: 'Stents' },
        { left: 'Must be taken regularly over a long time; may cause side effects', answer: 'Statins' },
        { left: 'Involves a surgical procedure', answer: 'Stents' },
        { left: 'Aims to reduce the risk of a heart attack', answer: 'Both' }
      ] },
    { id: 'q8_3', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'Which statement about coronary circulation is correct?',
      options: [
        o('It is a branch of the systemic circulation; only some blood passes through it', true, 'Correct.'),
        o('Every red blood cell passes through the coronary arteries on each circuit', false, 'Most blood continues along the aorta to the rest of the body.'),
        o('It is part of the pulmonary circulation', false, 'It branches from the aorta, not the pulmonary artery.'),
        o('It carries deoxygenated blood to the heart muscle', false, 'Coronary arteries carry oxygenated blood.')
      ] }
  ],
  c9: [
    { id: 'q9_1', type: 'match', ao: 'AO1', marks: 4, prompt: 'Match each feature to the type of blood vessel.',
      choices: ['Artery', 'Vein', 'Capillary'],
      pairs: [
        { left: 'Thick layers of muscle and elastic fibres', answer: 'Artery' },
        { left: 'Valves to prevent backflow', answer: 'Vein' },
        { left: 'Wall only one cell thick', answer: 'Capillary' },
        { left: 'Wide lumen with thin walls; low blood pressure', answer: 'Vein' }
      ] },
    { id: 'q9_2', type: 'order', ao: 'AO1', marks: 2, prompt: 'Put these in the order blood flows from the left ventricle back to the heart.',
      items: ['Left ventricle', 'Aorta', 'Artery', 'Capillary', 'Vein', 'Vena cava', 'Right atrium'] },
    { id: 'q9_3', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'At rest, the heart pumps 4800 cm³ of blood in one minute. Calculate the mean rate of blood flow in cm³ per second.',
      options: [
        o('80 cm³/s', true, 'Correct: 4800 ÷ 60 = 80 cm³ per second.'),
        o('288 000 cm³/s', false, 'You multiplied by 60. There are 60 seconds in a minute, so divide.'),
        o('4800 cm³/s', false, 'That is per minute. Convert to per second.'),
        o('48 cm³/s', false, 'Divide by 60, not 100.')
      ] }
  ]
};

const heartSVG = `<svg viewBox="0 0 320 300" class="diagram" role="img" aria-label="Simplified front view of the heart with numbered labels 1 to 8">
  <rect x="0" y="0" width="320" height="300" fill="#0f1720"/>
  <rect x="60" y="70" width="90" height="70" rx="18" fill="#3a5a9a" stroke="#9fb3c8"/>
  <rect x="170" y="70" width="90" height="70" rx="18" fill="#a33a3a" stroke="#9fb3c8"/>
  <path d="M60 150 h90 v40 q-20 70 -60 70 q-30 0 -30 -50 z" fill="#3a5a9a" stroke="#9fb3c8"/>
  <path d="M170 150 h90 v40 q0 80 -70 80 q-20 0 -20 -50 z" fill="#a33a3a" stroke="#9fb3c8"/>
  <rect x="152" y="70" width="16" height="200" fill="#5a2a2a"/>
  <path d="M75 143 l15 8 l15 -8 M195 143 l15 8 l15 -8" stroke="#eee" stroke-width="2" fill="none"/>
  <path d="M80 72 V22" stroke="#6b7fd7" stroke-width="16" fill="none"/>
  <path d="M182 165 V48 C182 18 118 18 116 44" stroke="#d14b4b" stroke-width="14" fill="none"/>
  <path d="M138 165 V56 C138 36 220 34 268 32" stroke="#6b7fd7" stroke-width="13" fill="none"/>
  <path d="M312 105 H258" stroke="#d14b4b" stroke-width="12" fill="none"/>
  ${[[80, 34, 1], [150, 16, 2], [276, 46, 3], [300, 92, 4], [105, 105, 5], [215, 105, 6], [100, 205, 7], [215, 212, 8]].map(([x, y, n]) => `<g><circle cx="${x}" cy="${y}" r="11" fill="#fff"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#111">${n}</text></g>`).join('')}
  <text x="160" y="284" fill="#9fb3c8" font-size="10" text-anchor="middle">Front view: the right side of the heart is on the LEFT of the diagram.</text>
  <text x="160" y="296" fill="#9fb3c8" font-size="10" text-anchor="middle">Blue/red = colour code only (deoxygenated/oxygenated). Real blood is always red.</text>
</svg>`;

const pressureSVG = (() => {
  const data = [['Aorta', 95], ['Arteries', 90], ['Arterioles', 60], ['Capillaries', 25], ['Venules', 15], ['Veins', 8], ['Vena cava', 3]];
  const bars = data.map(([n, v], i) => {
    const x = 50 + i * 38, h = v * 1.8;
    return `<rect x="${x}" y="${200 - h}" width="26" height="${h}" fill="#4fb3c8"/><text x="${x + 13}" y="${195 - h}" fill="#e6edf3" font-size="10" text-anchor="middle">${v}</text><text x="${x + 13}" y="214" fill="#c9d6e2" font-size="9" text-anchor="middle" transform="rotate(25 ${x + 13} 214)">${n}</text>`;
  }).join('');
  return `<svg viewBox="0 0 330 250" class="diagram" role="img" aria-label="Bar chart of mean blood pressure: aorta 95, arteries 90, arterioles 60, capillaries 25, venules 15, veins 8, vena cava 3 millimetres of mercury">
    <rect width="330" height="250" fill="#0f1720"/>
    <line x1="45" y1="200" x2="320" y2="200" stroke="#9fb3c8"/><line x1="45" y1="20" x2="45" y2="200" stroke="#9fb3c8"/>
    ${[0, 25, 50, 75, 100].map(v => `<text x="40" y="${204 - v * 1.8}" fill="#9fb3c8" font-size="9" text-anchor="end">${v}</text><line x1="45" x2="320" y1="${200 - v * 1.8}" y2="${200 - v * 1.8}" stroke="#2a3a4a" stroke-dasharray="2 3"/>`).join('')}
    <text x="12" y="120" fill="#c9d6e2" font-size="10" transform="rotate(-90 12 120)" text-anchor="middle">Mean pressure / mmHg</text>
    ${bars}
    <text x="182" y="246" fill="#9fb3c8" font-size="9" text-anchor="middle">Typical approximate resting values (illustrative)</text>
  </svg>`;
})();

export const EXAM = [
  { id: 'secA', title: 'A. Multiple choice', questions: [
    { id: 'e_a1', type: 'mcq', ao: 'AO1', marks: 1, prompt: 'Which blood vessel carries blood from the lungs to the heart?',
      options: [o('Pulmonary vein', true, 'Correct.'), o('Pulmonary artery', false, 'This carries blood from the heart to the lungs.'), o('Aorta', false, 'The aorta leaves the left ventricle.'), o('Vena cava', false, 'The vena cava returns blood from the body.')] },
    { id: 'e_a2', type: 'mcq', ao: 'AO1', marks: 1, prompt: 'Which feature of red blood cells increases the surface area for oxygen diffusion?',
      options: [o('Biconcave shape', true, 'Correct.'), o('No nucleus', false, 'This gives more room for haemoglobin, not more surface area.'), o('Haemoglobin', false, 'Haemoglobin binds oxygen; it does not change surface area.'), o('Flexibility', false, 'Flexibility helps cells squeeze through capillaries.')] },
    { id: 'e_a3', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'Blood in the capillaries of a working muscle is compared with blood in the aorta. The capillary blood has…',
      options: [o('less oxygen and more carbon dioxide', true, 'Correct – respiring cells take in oxygen and release carbon dioxide.'), o('more oxygen and less carbon dioxide', false, 'Muscle cells remove oxygen from the blood.'), o('the same composition', false, 'Diffusion changes the composition.'), o('no oxygen at all', false, 'Some oxygen remains in blood leaving tissues.')] },
    { id: 'e_a4', type: 'mcq', ao: 'AO1', marks: 1, prompt: 'Where is the group of cells that controls the natural resting heart rate?',
      options: [o('Right atrium', true, 'Correct.'), o('Left atrium', false, 'It is on the right side.'), o('Left ventricle', false, 'It is in an atrium.'), o('Septum', false, 'It is in the right atrium wall.')] },
    { id: 'e_a5', type: 'mcq', ao: 'AO1', marks: 1, prompt: 'Which explains why the walls of arteries contain elastic fibres?',
      options: [o('To stretch and recoil, maintaining blood flow between heartbeats', true, 'Correct.'), o('To allow diffusion of oxygen', false, 'Artery walls are too thick for diffusion; capillaries do this.'), o('To prevent backflow', false, 'That is the function of valves.'), o('To pump blood', false, 'The heart pumps blood.')] }
  ] },
  { id: 'secB', title: 'B. Sequencing blood flow', questions: [
    { id: 'e_b1', type: 'order', ao: 'AO1', marks: 3, prompt: 'Put these structures in the correct order to show one complete circuit of the double circulatory system, starting at the vena cava.',
      items: ['Vena cava', 'Right atrium', 'Right ventricle', 'Pulmonary artery', 'Capillaries in the lungs', 'Pulmonary vein', 'Left atrium', 'Left ventricle', 'Aorta', 'Capillaries in body tissues'] }
  ] },
  { id: 'secC', title: 'C. Identifying structures', questions: [
    { id: 'e_c1', type: 'match', ao: 'AO1', marks: 4, prompt: 'Identify the structures labelled 1–8 on the diagram.', figure: heartSVG,
      choices: ['Vena cava', 'Aorta', 'Pulmonary artery', 'Pulmonary vein', 'Right atrium', 'Left atrium', 'Right ventricle', 'Left ventricle'],
      pairs: [
        { left: '1', answer: 'Vena cava' }, { left: '2', answer: 'Aorta' }, { left: '3', answer: 'Pulmonary artery' }, { left: '4', answer: 'Pulmonary vein' },
        { left: '5', answer: 'Right atrium' }, { left: '6', answer: 'Left atrium' }, { left: '7', answer: 'Right ventricle' }, { left: '8', answer: 'Left ventricle' }
      ] }
  ] },
  { id: 'secD', title: 'D. Data interpretation', questions: [
    { id: 'e_d1', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'Use the chart. By how much does mean blood pressure fall between the arteries and the capillaries?', figure: pressureSVG,
      options: [o('65 mmHg', true, 'Correct: 90 − 25 = 65 mmHg.'), o('25 mmHg', false, 'That is the capillary value. Subtract it from the artery value.'), o('115 mmHg', false, 'You added them.'), o('3.6 mmHg', false, 'That is a ratio, and the question asks for a difference.')] },
    { id: 'e_d2', type: 'short', ao: 'AO3', marks: 2, prompt: 'Use the chart to explain why many veins have valves but arteries do not.',
      points: ['Blood pressure in veins is very low (e.g. 8 mmHg, or 3 mmHg in the vena cava) compared with arteries (90 mmHg)', 'so blood could flow backwards in veins; valves prevent backflow (high pressure in arteries keeps blood moving forwards)'] },
    { id: 'e_d3', type: 'short', ao: 'AO2', marks: 3, prompt: 'Suggest why it is an advantage that blood pressure and flow are low in capillaries.',
      points: ['Capillary walls are only one cell thick / thin', 'so high pressure could damage / burst them', 'slower flow gives more time for diffusion / exchange of substances with cells'] }
  ] },
  { id: 'secE', title: 'E. Structured questions', questions: [
    { id: 'e_e1', type: 'short', ao: 'AO1', marks: 2, prompt: 'The pulmonary vein carries oxygenated blood. Explain why it is still classed as a vein.',
      points: ['Veins are defined by the direction of blood flow / veins carry blood towards the heart', 'The pulmonary vein carries blood from the lungs towards the heart (left atrium)'] },
    { id: 'e_e2', type: 'short', ao: 'AO2', marks: 3, prompt: 'A person has a narrowed coronary artery. Explain why they may get chest pain when they exercise but not at rest.',
      points: ['During exercise the heart beats faster / harder, so heart muscle needs more oxygen (for respiration)', 'The narrowed artery cannot supply enough blood / oxygen to meet this demand', 'Heart muscle is short of oxygen / respires anaerobically, causing pain'] },
    { id: 'e_e3', type: 'short', ao: 'AO3', marks: 3, prompt: 'Compare the use of stents and statins to treat coronary heart disease.',
      points: ['Stents work immediately / restore blood flow quickly; statins take time / act long term', 'Stents need surgery (risk of complications, e.g. infection or blood clots); statins are tablets but must be taken regularly and may have side effects', 'Statins reduce cholesterol to slow further fatty deposits anywhere; stents only treat one narrowed section'] }
  ] },
  { id: 'secF', title: 'F. Extended response', questions: [
    { id: 'e_f1', type: 'extended', ao: 'AO1/AO2', marks: 6,
      prompt: 'Describe how the structures of the heart and blood vessels make sure that muscle cells in the leg receive a good supply of oxygen.',
      points: [
        'Deoxygenated blood returns from the body in the vena cava to the right atrium',
        'The right ventricle pumps blood through the pulmonary artery to the lungs',
        'In lung capillaries, oxygen diffuses from the alveoli into the blood and binds to haemoglobin',
        'Oxygenated blood returns in the pulmonary vein to the left atrium (double circulation)',
        'The left ventricle has a thick muscular wall, contracting with force to pump blood at high pressure around the body',
        'Valves prevent backflow, so blood flows in one direction; the septum keeps oxygenated and deoxygenated blood separate',
        'The aorta and arteries have thick, muscular, elastic walls to withstand high pressure and maintain flow',
        'Capillaries have walls one cell thick, giving a short diffusion distance, and a large surface area',
        'Oxygen diffuses from high concentration in the blood to low concentration in respiring muscle cells'
      ],
      levels: [
        { level: 3, marks: '5–6', desc: 'A detailed and coherent explanation. Structures of the heart AND blood vessels are clearly linked to their functions, in a logical sequence, ending with diffusion into muscle cells.' },
        { level: 2, marks: '3–4', desc: 'Several relevant structures are described with some links to function. The sequence may be incomplete or some links missing.' },
        { level: 1, marks: '1–2', desc: 'Simple statements about the heart or vessels with few or no links to function.' },
        { level: 0, marks: '0', desc: 'No relevant content.' }
      ] }
  ] }
];

export const ALL_EXAM_QUESTIONS = EXAM.flatMap(s => s.questions);

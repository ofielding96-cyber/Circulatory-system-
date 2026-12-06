// Cardiovascular Treatment Lab: sections, fictional scenarios and questions.
// AQA 8461 4.2.2.4 (with 4.2.2.2 maths, 4.2.2.3 cells / blood products and a
// supporting link to 4.2.2.6 risk factors).
//
// All patients are FICTIONAL. Figures in datasets are invented for teaching and
// are labelled as such. Nothing here is individual medical advice.

const o = (t, ok, fb) => ({ t, ok, fb });

export const LAB_SECTIONS = [
  {
    id: 'chd', title: 'Coronary heart disease: stents and statins', level: 'core', spec: ['4.2.2.4a', '4.2.2.4b'],
    questions: [
      { id: 'lab_chd1', type: 'mcq', ao: 'AO1', marks: 1, prompt: 'In coronary heart disease, why does the heart muscle receive less oxygen?',
        options: [
          o('Layers of fatty material build up inside the coronary arteries, narrowing them and reducing blood flow', true, 'Correct. Less blood flow means less oxygen reaches the heart muscle cells for aerobic respiration.'),
          o('The blood in the coronary arteries is deoxygenated', false, 'Coronary arteries carry oxygenated blood (they branch from the aorta).'),
          o('The heart valves leak', false, 'That is a faulty valve, a different problem.'),
          o('The coronary arteries carry blood away from the heart muscle', false, 'Coronary arteries carry blood to the heart muscle.')
        ] },
      { id: 'lab_chd2', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'Fictional case: Alex starts taking statins and expects the fatty material in their arteries to disappear within a week. Which statement is the most accurate?',
        options: [
          o('Statins reduce blood cholesterol, which slows down the rate of fatty material deposit; they do not quickly remove existing deposits', true, 'Correct. Statins act slowly over months and years, and must be taken long-term.'),
          o('Statins dissolve fatty material within days', false, 'Statins slow further build-up – they are not a fast fix.'),
          o('Statins widen the artery like a stent', false, 'A stent holds the artery open mechanically; statins are drugs.'),
          o('Statins only work if a stent is fitted first', false, 'Statins can be used on their own or alongside a stent.')
        ] }
    ]
  },
  {
    id: 'valves', title: 'Faulty heart valves', level: 'core', spec: ['4.2.2.4c'],
    questions: [
      { id: 'lab_v1', type: 'match', ao: 'AO1', marks: 3, prompt: 'Match each valve to what happens to blood flow.',
        choices: ['Blood flows forwards freely; no backflow', 'Less blood flows forwards', 'Some blood leaks backwards'],
        pairs: [
          { left: 'A normal valve', answer: 'Blood flows forwards freely; no backflow' },
          { left: 'A valve that cannot open fully (stiff)', answer: 'Less blood flows forwards' },
          { left: 'A valve that cannot close fully (leaky)', answer: 'Some blood leaks backwards' }
        ] },
      { id: 'lab_v2', type: 'short', ao: 'AO2', marks: 3, prompt: 'Fictional case: Jo has a leaky valve between the left ventricle and the aorta. Explain why Jo gets tired quickly when walking uphill. (3 marks)',
        points: [
          'When the ventricle relaxes, some blood leaks back from the aorta into the ventricle / backflow',
          'so less blood (and oxygen) is pumped to the body with each beat / the heart pumps less efficiently',
          'so muscle cells get less oxygen for aerobic respiration / less energy is transferred (or more anaerobic respiration, causing fatigue)'
        ] }
    ]
  },
  {
    id: 'replace', title: 'Replacement valves', level: 'core', spec: ['4.2.2.4c', '4.2.2.4e'],
    questions: [
      { id: 'lab_r1', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'Fictional case: Sam would prefer not to take anti-clotting (anticoagulant) drugs for the rest of their life. Which replacement valve might be considered, and what is its main drawback?',
        options: [
          o('A biological valve – but it may wear out and need replacing after some years', true, 'Correct. Biological valves usually need little or no long-term anticoagulant medicine, but they are less durable than mechanical valves.'),
          o('A mechanical valve – but it may wear out within a year', false, 'Mechanical valves are very durable; their main drawback is the need for lifelong anticoagulants.'),
          o('A biological valve – it never needs replacing', false, 'Biological valves can wear out over time.'),
          o('A mechanical valve – it needs no medicine at all', false, 'Blood can clot on mechanical valves, so anticoagulants are usually needed for life.')
        ] },
      { id: 'lab_r2', type: 'short', ao: 'AO3', marks: 4, prompt: 'Evaluate the use of a mechanical valve rather than a biological valve. (4 marks)',
        points: [
          'Mechanical: very durable / usually lasts many years, so less likely to need further surgery',
          'Mechanical: blood clots can form on it, so anticoagulant drugs are needed for life',
          'Anticoagulants increase the risk of bleeding (e.g. from injuries) and need regular monitoring',
          'Biological: usually no lifelong anticoagulants, but may wear out and need replacing (more surgery, with its risks)',
          'A judgement: the better choice depends on the patient (e.g. age, other conditions, whether they can take anticoagulants safely) – there is no single “best” valve'
        ] }
    ]
  },
  {
    id: 'transplant', title: 'Heart transplants', level: 'core', spec: ['4.2.2.4d', '4.2.2.4e'],
    questions: [
      { id: 'lab_t1', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'Fictional case: Riley has heart failure, and their lungs are also badly damaged. Which transplant might be considered?',
        options: [
          o('A heart and lungs transplant from a donor', true, 'Correct. If both the heart and lungs have failed, a combined heart and lungs transplant may be considered. These are rare because suitable donor organs are very limited.'),
          o('A stent in the pulmonary artery', false, 'Stents widen narrowed coronary arteries; they do not replace failing organs.'),
          o('Statins', false, 'Statins slow fatty deposits; they cannot replace a failing heart.'),
          o('A replacement valve', false, 'Valves treat faulty valves, not heart failure caused by weak muscle and damaged lungs.')
        ] },
      { id: 'lab_t2', type: 'short', ao: 'AO1', marks: 3, prompt: 'Give three risks or problems of having a heart transplant. (3 marks)',
        points: [
          'Shortage of donors / long waiting time / may never receive a suitable heart',
          'Rejection: the immune system may attack the donor heart (as it is recognised as foreign)',
          'Immunosuppressant drugs are needed for life, which increase the risk of infections',
          'Risks of major surgery (e.g. bleeding, infection)',
          'Lifelong monitoring / regular check-ups are needed'
        ] }
    ]
  },
  {
    id: 'artificial', title: 'Artificial hearts', level: 'core', spec: ['4.2.2.4d', '4.2.2.4e'],
    questions: [
      { id: 'lab_a1', type: 'mcq', ao: 'AO1', marks: 1, prompt: 'Which describes how artificial hearts are usually used?',
        options: [
          o('To keep a patient alive while waiting for a heart transplant, or to allow the heart to rest as an aid to recovery', true, 'Correct. They are usually a temporary solution, not a guaranteed permanent replacement.'),
          o('As the first treatment for everyone with high cholesterol', false, 'High cholesterol is treated with lifestyle changes and drugs such as statins.'),
          o('To replace a single faulty valve', false, 'That is a replacement valve.'),
          o('As a permanent cure that never needs monitoring', false, 'Artificial hearts need careful monitoring and have risks such as clots, infection and mechanical failure.')
        ] },
      { id: 'lab_a2', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'Patients with an artificial heart are usually given anticoagulant (anti-clotting) drugs. Suggest why.',
        options: [
          o('Blood can clot on the artificial surfaces; a clot could block a blood vessel', true, 'Correct. Anticoagulants reduce clotting, but they increase the risk of bleeding.'),
          o('To stop the immune system rejecting the device', false, 'Artificial hearts are not living tissue, so they are not rejected like a donor heart. Anticoagulants affect clotting, not the immune system.'),
          o('To make the device pump faster', false, 'Drugs do not change the pump speed.'),
          o('To lower cholesterol', false, 'That is statins.')
        ] }
    ]
  },
  {
    id: 'evaluate', title: 'Evaluate treatments', level: 'core', spec: ['4.2.2.4e'],
    questions: [
      { id: 'lab_e1', type: 'match', ao: 'AO3', marks: 4, prompt: 'Fictional case: Morgan (aged 62) has narrowed coronary arteries and high blood cholesterol. Decide whether each piece of evidence supports using a STENT, supports using STATINS, or is NOT RELEVANT to choosing between them.',
        choices: ['Supports a stent', 'Supports statins', 'Not relevant'],
        pairs: [
          { left: 'Morgan has chest pain now because one artery is severely narrowed', answer: 'Supports a stent' },
          { left: 'Morgan’s blood cholesterol is high, so fatty material may keep building up', answer: 'Supports statins' },
          { left: 'Morgan would prefer to avoid any surgical procedure', answer: 'Supports statins' },
          { left: 'Morgan has blue eyes', answer: 'Not relevant' }
        ] },
      { id: 'lab_e2', type: 'extended', ao: 'AO3', marks: 6, prompt: 'Fictional case: Morgan (aged 62) has narrowed coronary arteries and high blood cholesterol. Morgan’s doctors are considering a stent, statins, or both. Evaluate the use of stents and statins to treat Morgan. Give a justified conclusion.',
        placeholder: 'Plan: stent – benefits, risks · statins – benefits, risks · compare · conclusion with a reason.',
        tip: 'Top-level answers compare benefits AND risks of BOTH treatments, use the information about Morgan, and end with a conclusion that is justified by the comparison. There is no single correct conclusion.',
        points: [
          'Stent: holds the narrowed coronary artery open, so blood flow (and oxygen) to the heart muscle increases quickly',
          'Stent: relieves symptoms such as chest pain soon after it is fitted',
          'Stent: needs a procedure (with risks, e.g. bleeding, infection, damage to the artery); the artery may narrow again / a clot may form on the stent',
          'Stent: does not stop fatty material building up elsewhere',
          'Statins: reduce blood cholesterol, so slow down the rate of fatty material deposit (in all arteries)',
          'Statins: no surgery needed; taken as tablets',
          'Statins: must be taken long-term; take time to work; do not remove existing deposits quickly; may have side effects (e.g. muscle aches) in some people',
          'Comparison: a stent acts quickly on one narrowed artery, statins act slowly on the cause (high cholesterol)',
          'Justified conclusion, e.g. both together: stent for immediate blood flow, statins to slow further build-up'
        ],
        levels: [
          { level: 3, marks: '5–6', desc: 'A detailed evaluation that compares benefits and risks of BOTH stents and statins, applied to Morgan, with a conclusion justified by the comparison.' },
          { level: 2, marks: '3–4', desc: 'Benefits and/or risks of both treatments are described, with some comparison. A conclusion is given but is only partly justified.' },
          { level: 1, marks: '1–2', desc: 'Simple statements about one or both treatments. Little or no comparison or justification.' },
          { level: 0, marks: '0', desc: 'No relevant content.' }
        ] }
    ]
  },
  {
    id: 'cells', title: 'Blood under the microscope & blood products', level: 'core', spec: ['4.2.2.3a', '4.2.2.3b', '4.2.2.3c', '4.2.2.3d'],
    questions: [
      { id: 'lab_c1', type: 'mcq', ao: 'AO2', marks: 1, figure: 'micro:smear', prompt: 'Look at the real photograph (micrograph) of stained human blood. Most of the cells are pale pink discs with no nucleus. What are they?',
        options: [
          o('Red blood cells', true, 'Correct. They have no nucleus (more room for haemoglobin) and are the most common cell in blood.'),
          o('White blood cells', false, 'White blood cells have a nucleus that stains dark purple, and they are much less common.'),
          o('Platelets', false, 'Platelets are tiny fragments, much smaller than these cells.'),
          o('Plasma', false, 'Plasma is the liquid – it is not a cell.')
        ] },
      { id: 'lab_c2', type: 'mcq', ao: 'AO2', marks: 1, figure: 'micro:wbc', prompt: 'In this real micrograph, one cell is larger than the others and has a large purple-stained nucleus. Identify the cell and its general role.',
        options: [
          o('A white blood cell – part of the immune system, defending the body against pathogens', true, 'Correct. There are several types of white blood cell: some engulf pathogens (phagocytosis); others produce antibodies or antitoxins. Not every white blood cell does all of these.'),
          o('A red blood cell – carrying oxygen', false, 'Red blood cells have no nucleus.'),
          o('A platelet – helping blood to clot', false, 'Platelets are small cell fragments with no nucleus.'),
          o('A cell from the artery wall', false, 'This is a blood smear: the cells are suspended in plasma.')
        ] },
      { id: 'lab_c5', type: 'mcq', ao: 'AO2', marks: 1, figure: 'micro:plt', prompt: 'This real micrograph is magnified further. The small, irregular purple-stained fragments between the red blood cells are much smaller than a cell. What are they, and what do they do?',
        options: [
          o('Platelets – cell fragments that help the blood to clot', true, 'Correct. Clotting at a wound reduces blood loss and helps stop pathogens getting in.'),
          o('Nuclei that have fallen out of red blood cells', false, 'They are platelets. (Red blood cells lose their nucleus as they develop, but these are not those nuclei.)'),
          o('Bacteria', false, 'These are a normal part of blood – platelets.'),
          o('Small white blood cells that make antibodies', false, 'White blood cells are larger than red blood cells and have a large nucleus.')
        ] },
      { id: 'lab_c3', type: 'mcq', ao: 'AO1', marks: 1, prompt: 'Which substance is NOT normally transported dissolved in plasma?',
        options: [
          o('Oxygen bound to haemoglobin', true, 'Correct – most oxygen is carried by haemoglobin inside red blood cells, not dissolved in plasma.'),
          o('Carbon dioxide', false, 'Plasma does transport carbon dioxide (from respiring cells to the lungs).'),
          o('Urea', false, 'Plasma transports urea from the liver to the kidneys.'),
          o('Hormones and the soluble products of digestion', false, 'Plasma transports these too.')
        ] },
      { id: 'lab_c4', type: 'short', ao: 'AO3', marks: 4, figure: 'products', prompt: 'Fictional case: after a serious accident, Casey has lost a lot of blood and is given a transfusion of donated red blood cells and platelets. Use the information in the table to evaluate the benefits and risks of using these blood products. (4 marks)',
        points: [
          'Benefit: replaces lost red blood cells, so more oxygen can be carried to the body’s cells',
          'Benefit: donated platelets help the blood to clot, reducing further blood loss',
          'Risk: if the donated blood is not compatible (wrong blood group), the patient’s immune system may react against it – so blood is tested and matched first',
          'Risk: a very small chance of passing on an infection, which is reduced because donated blood is screened / risk of an allergic reaction',
          'Judgement: for a large blood loss the benefits are likely to outweigh the small risks (with matching and screening)'
        ] }
    ]
  },
  {
    id: 'maths', title: 'Blood-flow maths', level: 'core', spec: ['4.2.2.2f'],
    questions: [
      { id: 'lab_m1', type: 'numeric', ao: 'AO2', marks: 2, prompt: 'A volume of 360 cm³ of blood flows through an artery in 60 seconds. Calculate the rate of blood flow.',
        answer: 6, tolerance: 0.01, unit: 'cm³/s', working: 'Rate of blood flow = volume ÷ time = 360 cm³ ÷ 60 s = 6 cm³/s.' },
      { id: 'lab_m2', type: 'numeric', ao: 'AO2', marks: 2, prompt: 'Blood flows through a vein at 4 cm³/s. Calculate the volume of blood that flows through in 2 minutes.',
        answer: 480, tolerance: 0.5, unit: 'cm³', hint: 'Rearrange: volume = rate × time. Convert 2 minutes into seconds first.',
        working: 'Volume = rate × time. 2 minutes = 120 s. Volume = 4 cm³/s × 120 s = 480 cm³.' },
      { id: 'lab_m3', type: 'numeric', ao: 'AO2', marks: 2, prompt: 'Blood flows at a rate of 5 cm³/s. How long, in seconds, does it take for 75 cm³ of blood to flow past?',
        answer: 15, tolerance: 0.01, unit: 's', hint: 'Rearrange: time = volume ÷ rate.',
        working: 'Time = volume ÷ rate = 75 cm³ ÷ 5 cm³/s = 15 s.' },
      { id: 'lab_m4', type: 'numeric', ao: 'AO2', marks: 2, prompt: 'Unit conversion: blood flows through a large vessel at 3 dm³ (litres) per minute. Convert this rate into cm³ per second. (1 dm³ = 1000 cm³)',
        answer: 50, tolerance: 0.01, unit: 'cm³/s', hint: '3 dm³ = 3000 cm³, and 1 minute = 60 s.',
        working: '3 dm³ = 3 × 1000 = 3000 cm³. Rate = 3000 cm³ ÷ 60 s = 50 cm³/s.' },
      { id: 'lab_m5', type: 'numeric', ao: 'AO2', marks: 2, figure: 'flowtable', prompt: 'Use the table (invented model data). Calculate the percentage decrease in the rate of blood flow when the artery goes from 0% to 75% narrowed.',
        answer: 75, tolerance: 0.6, unit: '%', hint: 'Percentage decrease = (decrease ÷ original value) × 100.',
        working: 'Decrease = 1.2 − 0.3 = 0.9 cm³/s. Percentage decrease = 0.9 ÷ 1.2 × 100 = 75%.' },
      { id: 'lab_m6', type: 'mcq', ao: 'AO2', marks: 1, figure: 'flowtable', prompt: 'Use the table (invented model data). Which statement describes the pattern?',
        options: [
          o('As the percentage narrowing increases, the rate of blood flow decreases – and it falls more steeply at greater narrowing', true, 'Correct. Notice the drop gets bigger as the artery narrows further.'),
          o('Rate of blood flow is directly proportional to the narrowing', false, 'The rate decreases as narrowing increases, and not by equal amounts.'),
          o('Narrowing has no effect on the rate of blood flow', false, 'The rate falls from 1.2 to 0.3 cm³/s.'),
          o('Rate of blood flow increases as narrowing increases', false, 'Read the table again – it decreases.')
        ] },
      { id: 'lab_m7', type: 'numeric', ao: 'AO2', marks: 1, level: 'beyond', prompt: 'Optional challenge (Beyond GCSE). Cardiac output = stroke volume × heart rate. A heart pumps 70 cm³ per beat (stroke volume) at 72 beats per minute. Calculate the cardiac output in cm³ per minute.',
        answer: 5040, tolerance: 0.5, unit: 'cm³/min', working: 'Cardiac output = 70 cm³ × 72 beats/min = 5040 cm³/min (about 5 dm³ per minute).' }
    ]
  },
  {
    id: 'risk', title: 'Supporting module: risk factors for cardiovascular disease', level: 'support', spec: ['4.2.2.6'],
    questions: [
      { id: 'lab_k1', type: 'mcq', ao: 'AO3', marks: 1, figure: 'riskscatter', prompt: 'Use the scatter diagram (invented data from 12 fictional adults). Which statement best describes the relationship?',
        options: [
          o('There is a positive correlation: people with higher saturated fat intake tended to have higher blood cholesterol', true, 'Correct. The points slope upwards from left to right, although they do not lie on a perfect line.'),
          o('There is a negative correlation', false, 'In a negative correlation, one variable falls as the other rises.'),
          o('There is no correlation', false, 'The points show a clear upward trend.'),
          o('It proves that saturated fat causes high cholesterol in everyone', false, 'A correlation alone does not prove cause, and individuals vary.')
        ] },
      { id: 'lab_k2', type: 'mcq', ao: 'AO3', marks: 1, figure: 'riskbar', prompt: 'Use the bar chart (invented data). A student says: “This proves smoking is the only cause of cardiovascular disease.” Why is this conclusion not valid?',
        options: [
          o('The data show a correlation; they do not on their own show cause, and non-smokers also develop CVD – many factors interact', true, 'Correct. Scientists have found causal mechanisms for smoking (e.g. chemicals in smoke damage artery linings), but that evidence comes from other studies, not from this chart alone. CVD has several interacting risk factors.'),
          o('The bar chart shows smokers have fewer cases', false, 'Read the chart again – smokers have more cases.'),
          o('Bar charts can never show differences', false, 'They can show differences; the issue is cause versus correlation.'),
          o('There is no difference between the groups', false, 'There is a difference.')
        ] },
      { id: 'lab_k3', type: 'short', ao: 'AO3', marks: 2, prompt: 'In the bar chart study, suggest two other factors that should have been controlled or taken into account, and explain why. (2 marks)',
        points: [
          'A named factor, e.g. age, diet, amount of exercise, body mass, genetics/family history, alcohol',
          'Because these also affect the risk of CVD / are confounding variables, so the difference may not be due to smoking alone',
          'Sample size / how representative the groups are (larger samples make results more repeatable)'
        ] },
      { id: 'lab_k4', type: 'numeric', ao: 'AO2', marks: 1, figure: 'riskbar', prompt: 'Use the bar chart (invented data). How many times greater is the number of cases per 1000 in smokers than in non-smokers?',
        answer: 2.5, tolerance: 0.01, unit: 'times', hint: 'Divide the smokers’ value by the non-smokers’ value.', working: '45 ÷ 18 = 2.5 times greater.' }
    ]
  }
];

export const LAB_QUESTIONS = LAB_SECTIONS.flatMap(s => s.questions);
LAB_SECTIONS.forEach(s => s.questions.forEach(q => { q.level = q.level || s.level; q.spec = s.spec; }));

// Invented teaching data used by the Lab figures (labelled as invented in the UI).
export const FLOW_TABLE = [[0, 1.2], [25, 1.1], [50, 0.8], [75, 0.3]];  // % narrowing → cm³/s
export const RISK_BAR = [['Non-smokers', 18], ['Smokers', 45]];           // CVD cases per 1000 people (invented)
export const RISK_SCATTER = [[8, 4.1], [10, 4.4], [12, 4.3], [14, 4.9], [16, 4.7], [18, 5.2], [20, 5.0], [22, 5.6], [24, 5.4], [26, 6.0], [28, 5.7], [30, 6.3]]; // g saturated fat per day → mmol/dm³ cholesterol (invented)

// Replacement valves and heart-failure treatments: comparison data (simplified, general).
export const VALVE_COMPARE = [
  ['Made from', 'Synthetic materials, e.g. metal / carbon leaflets in a ring', 'Animal tissue (e.g. from pigs or cows) or human donor tissue, often on a frame'],
  ['Durability', 'Very durable – usually lasts for many years', 'May wear out and need replacing after some years'],
  ['Blood clots', 'Higher risk of clots forming on the valve', 'Lower risk of clots'],
  ['Anticoagulant drugs', 'Usually needed for life (increase bleeding risk; need monitoring)', 'Usually not needed long-term'],
  ['Surgery', 'Major surgery, with risks such as bleeding and infection', 'Major surgery; another operation may be needed later if it wears out'],
  ['Other', 'May make a quiet clicking sound', '—']
];

export const HF_COMPARE = [
  ['What it is', 'A healthy heart (or heart and lungs) from a donor who has died', 'A mechanical pump that takes over or assists the pumping of the heart'],
  ['Main benefits', 'Can work like a healthy heart for many years', 'Can be used while waiting for a donor, or to let the heart rest; no rejection of living tissue'],
  ['Main risks / problems', 'Shortage of donors; rejection; lifelong immunosuppressants increase infection risk; major surgery', 'Blood clots (anticoagulants needed); infection; mechanical failure; power supply; usually not permanent'],
  ['Monitoring', 'Lifelong check-ups for rejection and infection', 'Regular checks of the device and of anticoagulant levels']
];

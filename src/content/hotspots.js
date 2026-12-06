// Discoverable information hotspots.
// Position: tube + cp (route position) + ang (degrees round the vessel, 0 = up,
// 90 = right when facing the direction of flow) + rad (fraction of lumen radius).
// anchor: attach to a generated structure instead (alveolus, fibre, ostium).
// los:false = can be seen through translucent capillary walls.
// Curriculum level (core / support / beyond) is set per hotspot and per question in CLASS below.

const mcq = (prompt, options, ao = 'AO1') => ({ type: 'mcq', prompt, options, ao });
const short = (prompt, points, ao = 'AO1') => ({ type: 'short', prompt, points, ao });
const o = (t, ok, fb) => ({ t, ok: !!ok, fb });

export const HOTSPOTS = [
  // ---------------- Checkpoint 1: leg vein + vena cava ----------------
  { id: 'h_vein_valve', stop: 'vein', tube: 'main', cp: 1.85, ang: 15, rad: 0.3,
    title: 'Valve in a vein',
    text: 'Many veins – especially in the arms and legs – contain valves. Each valve has two pocket-shaped flaps. When blood starts to slip backwards, the pockets fill and the flaps press together, closing the vein. Watch the next valve too: veins have a series of them.',
    sf: 'Blood in veins is at low pressure, so valves are needed to prevent backflow and keep blood moving towards the heart.',
    vocab: ['valve', 'vein', 'backflow'],
    misconception: 'Valves do not pump blood. Muscles (the heart, or skeletal muscles squeezing veins) move blood; valves only stop it going the wrong way.',
    q: mcq('Why do veins need valves but most arteries do not?', [
      o('Blood in veins is at low pressure and could flow backwards', true, 'Correct. Pressure in veins is low, so without valves blood could pool or flow backwards.'),
      o('Veins carry deoxygenated blood', false, 'Oxygen content is not the reason – the pulmonary vein carries oxygenated blood. Think about pressure.'),
      o('Valves pump blood up the leg', false, 'Valves do not pump. They only prevent backflow.'),
      o('Veins have thicker walls than arteries', false, 'Veins have thinner walls than arteries. Think about blood pressure.')
    ]) },
  { id: 'h_vein_wall', stop: 'vein', tube: 'main', cp: 1.45, ang: 300, rad: 0.8,
    title: 'Vein wall and wide lumen',
    text: 'Compare this with an artery later: the wall here is relatively thin, with little muscle or elastic tissue, and the space inside (lumen) is wide.',
    sf: 'Blood returns at low pressure, so a thick wall is not needed. A wide lumen lets blood flow back easily with little resistance.',
    vocab: ['vein', 'lumen'],
    misconception: 'A vein is defined as a vessel carrying blood TOWARDS the heart – not as a vessel carrying deoxygenated blood.',
    q: mcq('Which definition of a vein is correct?', [
      o('A vessel that carries blood towards the heart', true, 'Yes – direction relative to the heart defines arteries and veins.'),
      o('A vessel that carries deoxygenated blood', false, 'The pulmonary vein carries oxygenated blood, so this cannot be the definition.'),
      o('A vessel with a pulse', false, 'Arteries have a pulse, because of the pressure surges from the heart.'),
      o('A vessel that carries blood away from the heart', false, 'That describes an artery.')
    ]) },
  { id: 'h_muscle_pump', stop: 'vein', tube: 'main', cp: 2.55, ang: 120, rad: 0.55,
    title: 'Squeezed by muscles',
    text: 'Leg veins run between skeletal muscles. Every few seconds the muscles contract and squeeze the vein: blood is pushed towards the heart and the valves ahead open. As the muscles relax, blood begins to fall back, so the valves close.',
    sf: 'Valves make sure that squeezing can only move blood one way – towards the heart. This helps blood return from the legs, against gravity, even though its pressure is low.',
    vocab: ['valve', 'vein', 'backflow'],
    misconception: 'The valves themselves do not push blood. They only stop it flowing backwards.',
    q: mcq('Watch the valve. When is it closed?', [
      o('When blood starts to flow backwards, away from the heart', true, 'Correct. Backflow fills the pockets and pushes the flaps together.'),
      o('When blood is pushed towards the heart', false, 'Blood moving towards the heart pushes the flaps open, against the wall.'),
      o('All the time – blood passes through tiny holes in it', false, 'Look again: the flaps open wide to let blood through.'),
      o('Only when the heart contracts', false, 'These valves respond to blood movement in the vein, not directly to the heartbeat.')
    ], 'AO2') },
  { id: 'h_rbc', stop: 'vc', tube: 'main', cp: 5.3, ang: 230, rad: 0.5,
    title: 'Red blood cell (specimen)',
    text: 'A biconcave disc – thin in the centre, thicker at the rim. It contains the red pigment haemoglobin and has no nucleus. (This specimen is enlarged; real red blood cells are about 7–8 µm across.)',
    sf: 'The biconcave shape gives a large surface area for oxygen to diffuse in and out. No nucleus means more room for haemoglobin to carry oxygen.',
    vocab: ['red blood cell', 'haemoglobin', 'biconcave', 'oxyhaemoglobin'],
    misconception: 'Deoxygenated blood is not blue. It is dark red. Diagrams use blue only as a colour code.',
    q: short('Give two ways a red blood cell is adapted to carry oxygen. (2 marks)', [
      'Biconcave shape gives a large surface area (for diffusion of oxygen)',
      'No nucleus, so more room for haemoglobin',
      'Contains haemoglobin, which binds to oxygen',
      'Small and flexible so it can squeeze through capillaries'
    ]) },
  { id: 'h_plasma', stop: 'vc', tube: 'main', cp: 5.6, ang: 120, rad: 0.45,
    title: 'Plasma',
    text: 'The pale yellow liquid part of blood (about 55% of blood volume). The cells you see are suspended in it. Here it looks red because it is packed with red blood cells.',
    sf: 'Plasma transports dissolved substances: carbon dioxide from organs to the lungs, soluble products of digestion (such as glucose) from the small intestine, urea from the liver to the kidneys, hormones and proteins.',
    vocab: ['plasma', 'urea', 'hormone'],
    misconception: 'Most carbon dioxide is carried in the plasma, not by haemoglobin – haemoglobin mainly carries oxygen. (Exactly how CO₂ is carried in plasma is beyond GCSE.)',
    q: mcq('Blood is described as a tissue. Why?', [
      o('It is made of different cells and fluid working together to perform a function', true, 'Good. A tissue is a group of cells with a similar structure and function – blood is an unusual, liquid tissue.'),
      o('It is found inside organs', false, 'Being inside organs does not make something a tissue.'),
      o('It is only made of red blood cells', false, 'Blood also contains plasma, white blood cells and platelets.'),
      o('It contains oxygen', false, 'Containing oxygen does not define a tissue.')
    ]) },
  { id: 'h_vena_cava', stop: 'vc', tube: 'main', cp: 4.9, ang: 0, rad: 0.4,
    title: 'Vena cava',
    text: 'The largest vein in the body. It collects deoxygenated blood from the body and empties it into the right atrium. (There are two: one from the lower body, which you are in now, and one from the head and arms.) Unlike the leg vein you have just left, it does not have pocket valves along its length.',
    sf: 'It is a vein because it carries blood towards the heart. Its wide lumen carries a large volume of blood back to the heart at low pressure, with little resistance.',
    vocab: ['vena cava', 'deoxygenated', 'right atrium'],
    q: mcq('Which chamber does the vena cava empty into?', [
      o('Right atrium', true, 'Correct – deoxygenated blood from the body enters the right atrium.'),
      o('Left atrium', false, 'The left atrium receives oxygenated blood from the pulmonary vein.'),
      o('Right ventricle', false, 'Blood reaches the right ventricle after passing through the right atrium.'),
      o('Left ventricle', false, 'The left ventricle pumps blood out into the aorta.')
    ]) },

  // ---------------- Checkpoint 2: right atrium ----------------
  { id: 'h_ra', stop: 'ra', tube: 'main', cp: 8.4, ang: 300, rad: 0.75,
    title: 'Right atrium',
    text: 'An upper chamber with a relatively thin muscular wall. It receives deoxygenated blood from the vena cava and contracts to push it into the right ventricle.',
    sf: 'The atria only need to push blood into the ventricles next to them, which needs much less pressure than pumping blood out of the heart, so they have less muscle than the ventricles.',
    vocab: ['atrium', 'deoxygenated'],
    misconception: 'In diagrams the heart is drawn as if you are facing the person, so the RIGHT side of the heart appears on the LEFT of the page.',
    q: mcq('Why are the walls of the atria thinner than the walls of the ventricles?', [
      o('Atria only push blood into the ventricles, which needs much less pressure', true, 'Correct – less force is needed, so less muscle.'),
      o('Atria do not contain muscle', false, 'Atria are muscular – they contract – but have less muscle.'),
      o('Atria carry oxygenated blood', false, 'The right atrium carries deoxygenated blood. Wall thickness relates to the pressure the chamber must produce.'),
      o('Atria contain valves', false, 'Valve position is not the reason for wall thickness.')
    ], 'AO2') },
  { id: 'h_pacemaker', stop: 'ra', tube: 'main', cp: 7.6, ang: 25, rad: 0.72,
    title: 'The natural pacemaker',
    text: 'A group of cells in the wall of the right atrium controls the natural resting heart rate. (The glow is illustrative – it represents the electrical impulse, not real light.)',
    sf: 'These cells send out regular impulses that make the heart muscle contract. If they do not work properly, an artificial pacemaker – an electrical device – can correct irregularities in heart rate.',
    vocab: ['pacemaker', 'heart rate'],
    misconception: '"Pacemaker" does not only mean an implanted device – everyone has a natural pacemaker made of cells.',
    q: mcq('Where are the cells that control the natural resting heart rate?', [
      o('In the right atrium', true, 'Correct – this is stated in the AQA specification.'),
      o('In the brain', false, 'The brain can change heart rate, but the pacemaker cells that set the resting rate are in the heart.'),
      o('In the left ventricle', false, 'Not quite – they are in an atrium.'),
      o('In the aorta', false, 'They are in the heart wall.')
    ]) },
  { id: 'h_tricuspid', stop: 'ra', tube: 'main', cp: 9.85, ang: 0, rad: 0.2,
    title: 'Tricuspid valve',
    text: 'The valve between the right atrium and right ventricle has three flaps. Watch it: open while blood flows from the atrium into the ventricle, then pushed shut as the ventricle starts to contract and the pressure in the ventricle rises above the pressure in the atrium.',
    sf: 'It prevents blood flowing back into the atrium when the ventricle contracts. Its closing makes the first heart sound ("lub").',
    vocab: ['valve', 'atrioventricular valve', 'backflow'],
    misconception: 'You do not need to learn the names of heart valves for GCSE – you can call it “the valve between the right atrium and right ventricle”. Valves are passive: they are pushed open or shut by differences in blood pressure.',
    q: mcq('When does this valve close?', [
      o('When the right ventricle starts to contract', true, 'Correct – pressure in the ventricle rises above the pressure in the atrium and pushes the flaps shut, preventing backflow.'),
      o('When the right atrium contracts', false, 'When the atrium contracts the valve is open, letting blood into the ventricle.'),
      o('When blood enters the vena cava', false, 'Think about which chamber is squeezing blood towards the valve from below.'),
      o('It never closes', false, 'Watch the flaps – they close every heartbeat.')
    ], 'AO2') },

  // ---------------- Checkpoint 3: right ventricle ----------------
  { id: 'h_rv', stop: 'rv', tube: 'main', cp: 11.75, anchor: 'window_rv',
    title: 'Right ventricle',
    text: 'This chamber pumps deoxygenated blood to the lungs through the pulmonary artery. Ridges of muscle line the inside wall. The round window cut through the wall here shows how thin the muscle is – you can see the yellow fatty outer surface of the heart close behind it.',
    sf: 'Its wall is muscular but thinner than the left ventricle. The pulmonary circuit to the lungs has much less resistance to blood flow than the circuit to the rest of the body, so a lower pressure is enough – and lower pressure avoids damaging the delicate lung capillaries.',
    vocab: ['ventricle', 'pulmonary artery'],
    q: mcq('Where does the right ventricle pump blood to?', [
      o('The lungs', true, 'Correct – via the pulmonary artery.'),
      o('The rest of the body', false, 'That is the left ventricle\'s job.'),
      o('The left ventricle', false, 'The two sides of the heart are separated by the septum.'),
      o('The heart muscle', false, 'Heart muscle is supplied by the coronary arteries.')
    ]) },
  { id: 'h_chordae', stop: 'rv', tube: 'main', cp: 10.6, ang: 200, rad: 0.55,
    title: 'Tendinous cords',
    text: 'The thin strings attached to the valve flaps are tendinous cords. They anchor the flaps to small muscles in the ventricle wall.',
    sf: 'They stop the valve flaps turning inside out when the ventricle contracts at high pressure.',
    vocab: ['valve'],
    misconception: 'These cords do not pull the valve open – the valve opens and closes because of pressure differences either side of it.',
    q: mcq('What makes a heart valve close?', [
      o('Blood pressure pushing the flaps together', true, 'Correct – a pressure difference pushes the flaps shut.'),
      o('Nerves telling the valve to close', false, 'Valves are passive flaps; they respond to pressure.'),
      o('The tendinous cords pulling them', false, 'The cords stop the flaps inverting; they do not close the valve.'),
      o('The pacemaker', false, 'The pacemaker controls contraction rate, not valves directly.')
    ], 'AO2') },
  { id: 'h_pulm_valve', stop: 'rv', tube: 'main', cp: 13.9, ang: 0, rad: 0.22,
    title: 'Pulmonary valve',
    text: 'Three pocket-shaped (semilunar) flaps at the exit to the pulmonary artery. They are pushed open once the pressure in the contracting ventricle rises above the pressure in the artery, and are pushed shut when the ventricle relaxes and its pressure falls below the artery’s – so blood cannot flow back.',
    sf: 'Prevents blood flowing back from the pulmonary artery into the right ventricle. Semilunar valves closing make the second heart sound ("dub").',
    vocab: ['valve', 'semilunar valve'],
    q: short('Explain why the heart needs valves. (2 marks)', [
      'Valves prevent the backflow of blood',
      'so blood flows in one direction through the heart / is pumped efficiently'
    ]) },

  // ---------------- Checkpoint 4: pulmonary artery ----------------
  { id: 'h_pa', stop: 'pa', tube: 'main', cp: 16.0, ang: 0, rad: 0.45,
    title: 'Pulmonary artery',
    text: 'Carries blood from the right ventricle to the lungs. It is an artery because it carries blood AWAY from the heart – even though the blood is deoxygenated.',
    sf: 'Like other arteries it has thick walls containing muscle and elastic fibres, to withstand the pressure surges from the ventricle.',
    vocab: ['pulmonary artery', 'artery', 'deoxygenated'],
    misconception: 'Not all arteries carry oxygenated blood. The pulmonary artery carries deoxygenated blood.',
    q: mcq('Which statement explains why the pulmonary artery is classed as an artery?', [
      o('It carries blood away from the heart', true, 'Correct – direction relative to the heart is what matters.'),
      o('It carries oxygenated blood', false, 'It carries deoxygenated blood – this is a classic trap.'),
      o('It carries blood to the heart', false, 'That would make it a vein.'),
      o('It has valves along its length', false, 'Valves along the length are a feature of veins.')
    ], 'AO2') },
  { id: 'h_artery_wall', stop: 'pa', tube: 'main', cp: 15.6, ang: 250, rad: 0.8,
    title: 'Artery wall',
    text: 'Feel the wall bulge with every heartbeat. Arteries have thick walls containing muscle and elastic fibres, and a relatively narrow lumen.',
    sf: 'Thick walls withstand high pressure. Elastic fibres stretch as blood surges in, then recoil, keeping blood flowing smoothly between beats. This surge is the pulse you can feel.',
    vocab: ['artery', 'elastic fibres', 'lumen', 'pulse'],
    q: short('Explain how the structure of an artery is related to its function. (3 marks)', [
      'Thick walls / thick layer of muscle',
      'to withstand / cope with high pressure (from the ventricles)',
      'Elastic fibres stretch and recoil to even out / maintain the flow (pressure) of blood'
    ], 'AO2') },
  { id: 'h_double_circ', stop: 'pa', tube: 'main', cp: 17.0, ang: 120, rad: 0.5,
    title: 'A double circulatory system',
    text: 'Blood passes through the heart twice for every complete circuit of the body: heart → lungs → heart (pulmonary circuit), then heart → body → heart (systemic circuit). You are now in the pulmonary circuit.',
    sf: 'Blood returning from the lungs is pumped again, at high pressure, so oxygen reaches body tissues quickly. Oxygenated and deoxygenated blood are kept separate.',
    vocab: ['double circulatory system', 'pulmonary circulation', 'systemic circulation'],
    q: mcq('Why is a double circulatory system an advantage to humans?', [
      o('Blood is re-pumped after the lungs, so it reaches the body at high pressure', true, 'Correct – after the lungs blood pressure is low, so it is pumped again by the left ventricle.'),
      o('Blood passes through the lungs twice', false, 'Blood passes through the HEART twice per circuit, not the lungs.'),
      o('It means the heart only needs two chambers', false, 'The human heart has four chambers.'),
      o('It mixes oxygenated and deoxygenated blood', false, 'It keeps them separate.')
    ], 'AO2') },

  // ---------------- Checkpoint 5: lungs ----------------
  { id: 'h_alveolus', stop: 'lung', anchor: 'alveolus', cp: 21.4, los: false,
    title: 'Alveolus (air sac)',
    text: 'Each rounded air sac is an alveolus. They grow in clusters at the end of the smallest airways – millions of them make up the lungs. Its wall is one cell thick and covered in capillaries like the one you are in. (Shown enlarged and simplified.)',
    sf: 'Alveoli are adapted for gas exchange: a very large surface area, thin walls for a short diffusion distance, a moist lining, and a rich blood supply that keeps the concentration gradient steep.',
    vocab: ['alveolus', 'surface area', 'diffusion', 'gas exchange'],
    q: short('Describe three ways the alveoli are adapted for efficient gas exchange. (3 marks)', [
      'Large surface area (many alveoli)',
      'Thin walls / one cell thick / short diffusion distance',
      'Good blood supply / many capillaries (maintains concentration gradient)',
      'Moist lining (gases dissolve)'
    ]) },
  { id: 'h_lung_cap', stop: 'lung', tube: 'main', cp: 21.6, ang: 0, rad: 0.35,
    title: 'Pulmonary capillary',
    text: 'You are now inside a capillary. Its wall is a single layer of flattened endothelial cells – just one cell thick – and the lumen is so narrow that red blood cells pass in single file.',
    sf: 'One-cell-thick walls give a short diffusion distance. Red cells pressed against the wall are very close to the air in the alveoli. Blood flows slowly here, allowing more time for exchange.',
    vocab: ['capillary', 'diffusion'],
    misconception: 'Capillaries are the vessels specialised for exchange. Artery and vein walls are much thicker, so they are not adapted for exchanging substances with cells.',
    q: mcq('Which feature of a capillary most helps diffusion?', [
      o('Walls one cell thick', true, 'Correct – a short diffusion distance.'),
      o('Thick elastic walls', false, 'That describes arteries – a thick wall would make the diffusion distance longer.'),
      o('Valves', false, 'Capillaries do not have valves.'),
      o('A wide lumen', false, 'Capillaries have a very narrow lumen.')
    ]) },
  { id: 'h_gas_exchange', stop: 'lung', tube: 'main', cp: 22.2, ang: 180, rad: 0.35,
    title: 'Diffusion of oxygen and carbon dioxide',
    text: 'Pale cyan dots: oxygen moving from the air in the alveolus into the blood. Amber dots: carbon dioxide moving from the blood into the alveolus, to be breathed out. These dots are ILLUSTRATIVE – real molecules are far too small to see.',
    sf: 'Each gas diffuses from a higher to a lower concentration. Breathing (ventilation) and blood flow keep the concentration gradients steep.',
    vocab: ['diffusion', 'concentration gradient', 'gas exchange'],
    misconception: 'Oxygen is not pumped or actively transported into the blood. Diffusion is passive – no energy from respiration is needed.',
    q: mcq('Why does oxygen move from the alveoli into the blood?', [
      o('The concentration of oxygen is higher in the alveoli than in the blood', true, 'Correct – net movement down a concentration gradient.'),
      o('The heart pumps oxygen into the blood', false, 'The heart pumps blood, not oxygen across membranes.'),
      o('Red blood cells actively absorb it using energy', false, 'This is diffusion, a passive process.'),
      o('Carbon dioxide pushes it in', false, 'Each gas moves down its own concentration gradient.')
    ], 'AO2') },
  { id: 'h_haemoglobin', stop: 'lung', tube: 'main', cp: 21.15, ang: 270, rad: 0.35,
    title: 'Haemoglobin picks up oxygen',
    text: 'Watch the cells change from dark red to bright red as they move through this capillary. Haemoglobin binds oxygen to form oxyhaemoglobin.',
    sf: 'In the tissues, where oxygen concentration is low, oxyhaemoglobin releases its oxygen.',
    vocab: ['haemoglobin', 'oxyhaemoglobin', 'oxygenated'],
    misconception: 'Blood never turns blue. Oxygenated blood is bright red; deoxygenated blood is dark red.',
    q: mcq('What happens to haemoglobin in the lungs?', [
      o('It combines with oxygen to form oxyhaemoglobin', true, 'Correct.'),
      o('It releases oxygen', false, 'That happens in respiring tissues.'),
      o('It combines with glucose', false, 'Glucose is carried dissolved in plasma.'),
      o('It is made into new red blood cells', false, 'Red blood cells are made in bone marrow.')
    ]) },

  // ---------------- Checkpoint 6: pulmonary vein + left atrium ----------------
  { id: 'h_pv', stop: 'pv', tube: 'main', cp: 27.8, ang: 0, rad: 0.45,
    title: 'Pulmonary vein',
    text: 'Carries oxygenated blood from the lungs back to the left atrium. It is a vein because it carries blood TOWARDS the heart.',
    sf: 'Like other veins it has a relatively thin wall and wide lumen; the blood is at low pressure after passing through the lung capillaries.',
    vocab: ['pulmonary vein', 'vein', 'oxygenated'],
    misconception: 'The pulmonary veins carry oxygenated blood – proof that veins are defined by the direction of blood flow (towards the heart), not by how much oxygen the blood carries.',
    q: mcq('A student says: "Veins carry deoxygenated blood." Which vessel shows this is wrong?', [
      o('Pulmonary vein', true, 'Correct – it carries oxygenated blood to the heart.'),
      o('Vena cava', false, 'The vena cava does carry deoxygenated blood.'),
      o('Pulmonary artery', false, 'This is an artery – it shows that arteries can carry deoxygenated blood.'),
      o('Aorta', false, 'The aorta is an artery carrying oxygenated blood.')
    ], 'AO2') },
  { id: 'h_oxy_blood', stop: 'pv', tube: 'main', cp: 27.4, ang: 220, rad: 0.55,
    title: 'Oxygenated blood',
    text: 'The red blood cells here are brighter red because their haemoglobin is carrying oxygen as oxyhaemoglobin.',
    sf: 'Blood leaving the lungs has a high concentration of oxygen and a lower concentration of carbon dioxide.',
    vocab: ['oxygenated', 'oxyhaemoglobin'],
    misconception: 'On the minimap, blue is used to show deoxygenated blood. This is only a colour code – real blood is always red.',
    q: mcq('Compared with blood in the pulmonary artery, blood in the pulmonary vein has…', [
      o('more oxygen and less carbon dioxide', true, 'Correct – gas exchange has happened in the lungs.'),
      o('less oxygen and more carbon dioxide', false, 'That is the reverse.'),
      o('more oxygen and more carbon dioxide', false, 'Carbon dioxide diffused out into the alveoli.'),
      o('the same amount of both gases', false, 'Gas exchange in the lungs changes both.')
    ], 'AO2') },
  { id: 'h_la', stop: 'la', tube: 'main', cp: 31.3, ang: 60, rad: 0.75,
    title: 'Left atrium',
    text: 'Receives oxygenated blood from the pulmonary vein and contracts to push it into the left ventricle.',
    sf: 'Like the right atrium, it has a relatively thin muscular wall because it only pumps blood a short distance.',
    vocab: ['atrium', 'oxygenated'],
    q: mcq('Which blood vessel brings blood into the left atrium?', [
      o('Pulmonary vein', true, 'Correct.'),
      o('Vena cava', false, 'The vena cava enters the right atrium.'),
      o('Aorta', false, 'The aorta leaves the left ventricle.'),
      o('Pulmonary artery', false, 'The pulmonary artery leaves the right ventricle.')
    ]) },
  { id: 'h_bicuspid', stop: 'la', tube: 'main', cp: 32.85, ang: 0, rad: 0.2,
    title: 'Bicuspid (mitral) valve',
    text: 'The valve between the left atrium and left ventricle has two flaps. Like the tricuspid valve, it is held by tendinous cords.',
    sf: 'Prevents backflow into the left atrium when the powerful left ventricle contracts.',
    vocab: ['valve', 'atrioventricular valve'],
    q: mcq('A faulty valve does not close fully. Suggest the effect.', [
      o('Some blood leaks backwards, so the heart pumps less efficiently', true, 'Correct – leaky valves reduce the volume of blood pumped forward. Faulty valves can be replaced with biological or mechanical valves.'),
      o('The heart stops beating', false, 'The heart keeps beating, but less efficiently.'),
      o('Blood becomes deoxygenated', false, 'Oxygenation happens in the lungs.'),
      o('There is no effect', false, 'Backflow reduces how much blood is pumped forward.')
    ], 'AO2') },

  // ---------------- Checkpoint 7: left ventricle ----------------
  { id: 'h_lv', stop: 'lv', tube: 'main', cp: 34.6, ang: 90, rad: 0.8,
    title: 'Left ventricle',
    text: 'The most muscular chamber. It pumps oxygenated blood into the aorta and around the whole body.',
    sf: 'It has the thickest muscular wall. Its contractions produce a higher pressure than the right ventricle, which is needed to overcome the resistance of the systemic circulation and push blood all around the body.',
    vocab: ['ventricle', 'aorta'],
    q: mcq('Which chamber of the heart has the thickest muscular wall?', [
      o('Left ventricle', true, 'Correct.'),
      o('Right ventricle', false, 'The right ventricle only pumps to the lungs.'),
      o('Left atrium', false, 'Atria have thin walls.'),
      o('Right atrium', false, 'Atria have thin walls.')
    ]) },
  { id: 'h_lv_wall', stop: 'lv', tube: 'main', cp: 34.85, anchor: 'window_lv',
    title: 'Measuring wall thickness',
    text: 'A window has been cut through the wall here so you can see its thickness. Look how deep the muscle goes before you reach the yellow fatty outer surface – about three times deeper than the window in the right ventricle. Open Investigation A to measure both walls in cross-section.',
    sf: 'Thicker wall = more muscle = more force when it contracts = higher blood pressure.',
    vocab: ['ventricle'],
    action: { label: 'Open Investigation A', investigation: 'A' },
    q: mcq('Thicker heart muscle can contract with…', [
      o('more force, producing higher pressure', true, 'Correct.'),
      o('less force, producing lower pressure', false, 'More muscle produces more force.'),
      o('more oxygen', false, 'Wall thickness relates to force and pressure.'),
      o('a slower heart rate', false, 'Heart rate is set by the pacemaker.')
    ]) },
  { id: 'h_septum', stop: 'lv', tube: 'main', cp: 35.0, ang: 270, rad: 0.8,
    title: 'Septum',
    text: 'The muscular wall between the left and right sides of the heart. On the other side of this wall is the right ventricle.',
    sf: 'It keeps oxygenated and deoxygenated blood apart, so blood pumped to the body has as much oxygen as possible.',
    vocab: ['septum'],
    q: mcq('A baby is born with a hole in the septum between the ventricles. In this baby, some deoxygenated blood passes through the hole from the right ventricle into the left ventricle. Suggest why the baby may be short of energy.', [
      o('Blood pumped to the body carries less oxygen, so cells carry out less aerobic respiration', true, 'Correct – deoxygenated blood mixes with oxygenated blood in the left ventricle, so less oxygen reaches body cells and less energy is released. (Not every hole in the septum works like this: in many, blood flows from the left side to the right instead, which has different effects.)'),
      o('The baby\'s blood cannot clot', false, 'Clotting depends on platelets.'),
      o('No blood reaches the lungs', false, 'Blood still reaches the lungs.'),
      o('The valves cannot open', false, 'The septum and valves are different structures.')
    ], 'AO2') },
  { id: 'h_aortic_valve', stop: 'lv', tube: 'main', cp: 36.9, ang: 0, rad: 0.22,
    title: 'Aortic valve',
    text: 'Three semilunar flaps at the entrance to the aorta. Watch them: they stay shut at the very start of each contraction, then are pushed open once the pressure in the left ventricle rises above the pressure in the aorta.',
    sf: 'Prevents backflow from the aorta into the left ventricle when the ventricle relaxes.',
    vocab: ['valve', 'semilunar valve'],
    q: mcq('While the left ventricle is pushing blood into the aorta, the valve leading into the aorta is ___ and the valve between the left atrium and left ventricle is ___.', [
      o('open; closed', true, 'Correct – blood is forced into the aorta and prevented from going back into the atrium.'),
      o('closed; open', false, 'Reverse it: the exit valve opens, the entry valve closes.'),
      o('open; open', false, 'Then blood would flow back into the atrium.'),
      o('closed; closed', false, 'Then blood could not leave the ventricle.')
    ], 'AO2') },

  // ---------------- Checkpoint 8: aorta + coronary ----------------
  { id: 'h_aorta', stop: 'aorta', tube: 'main', cp: 39.2, ang: 20, rad: 0.4,
    title: 'Aorta',
    text: 'The largest artery. It carries oxygenated blood from the left ventricle to the rest of the body. It arches over the heart before running down through the body.',
    sf: 'It has very thick, elastic walls to withstand the highest blood pressure in the circulation.',
    vocab: ['aorta', 'artery', 'oxygenated'],
    q: mcq('Put these in order of blood pressure, highest first:', [
      o('aorta → capillaries → vena cava', true, 'Correct – pressure falls along the circulation because the vessels resist blood flow; most of the fall happens in the narrow arterioles and capillaries.'),
      o('vena cava → capillaries → aorta', false, 'That is lowest first.'),
      o('capillaries → aorta → vena cava', false, 'Capillary pressure is lower than in the aorta.'),
      o('aorta → vena cava → capillaries', false, 'The vena cava has the lowest pressure.')
    ], 'AO2') },
  { id: 'h_elastic', stop: 'aorta', tube: 'main', cp: 38.9, ang: 190, rad: 0.8,
    title: 'Elastic recoil',
    text: 'Each beat stretches the aorta wall outwards; between beats it springs back. You can see and hear the surge.',
    sf: 'The recoil pushes blood onwards between heartbeats, smoothing the flow and maintaining pressure.',
    vocab: ['elastic fibres', 'pulse'],
    q: mcq('Why does an artery have a pulse but a vein does not?', [
      o('Pressure surges from each heartbeat stretch artery walls; by the time blood reaches veins the pressure is low and steady', true, 'Correct.'),
      o('Veins have valves', false, 'Valves stop backflow; they do not stop a pulse.'),
      o('Arteries contain oxygenated blood', false, 'The pulmonary artery has a pulse but contains deoxygenated blood.'),
      o('Veins are further from the skin', false, 'Many veins are close to the skin.')
    ], 'AO2') },
  { id: 'h_coronary_opening', stop: 'aorta', anchor: 'ostium',
    title: 'Opening of a coronary artery',
    text: 'Just above the aortic valve, a coronary artery branches off. Coronary arteries supply the heart muscle itself with oxygenated blood.',
    sf: 'The heart is a muscle that respires continuously, so it needs its own constant supply of oxygen and glucose.',
    vocab: ['coronary artery'],
    misconception: 'Only a small fraction of blood leaving the heart enters the coronary arteries. It is a branch of the systemic circulation – not a stop on every red blood cell\'s journey.',
    action: { label: 'Visit the coronary artery', stop: 'coronary' },
    q: mcq('Why can\'t heart muscle simply use oxygen from the blood inside its chambers?', [
      o('The wall is too thick for oxygen to diffuse through quickly enough', true, 'Correct – diffusion is only fast over short distances, so the muscle needs its own capillaries.'),
      o('Blood in the chambers has no oxygen', false, 'Blood in the left chambers is oxygenated.'),
      o('Heart muscle does not need oxygen', false, 'Heart muscle respires aerobically all the time.'),
      o('The valves block it', false, 'Valves are not the reason.')
    ], 'AO2') },
  { id: 'h_wbc', stop: 'aorta', tube: 'main', cp: 39.0, ang: 250, rad: 0.55,
    title: 'White blood cell (specimen)',
    text: 'Larger than a red blood cell, with a nucleus. White blood cells are part of the immune system. (Enlarged specimen.)',
    sf: 'There are different types of white blood cell with different jobs: some engulf pathogens (phagocytosis); others produce antibodies or antitoxins. Not every white blood cell does all of these. Look at real micrographs in the specimen inspector.',
    vocab: ['white blood cell', 'pathogen', 'phagocytosis'],
    q: mcq('How can you tell a white blood cell from a red blood cell in a micrograph?', [
      o('It has a nucleus', true, 'Correct – mature red blood cells have no nucleus.'),
      o('It is red', false, 'White blood cells are not red.'),
      o('It is smaller', false, 'Most white blood cells are larger than red blood cells.'),
      o('It is biconcave', false, 'That is the red blood cell shape.')
    ]) },
  { id: 'h_platelet', stop: 'aorta', tube: 'main', cp: 39.3, ang: 120, rad: 0.55,
    title: 'Platelets (specimen)',
    text: 'Small fragments of cells, with no nucleus. They help blood to clot at the site of a wound.',
    sf: 'A clot seals the wound, preventing excessive blood loss and reducing the entry of pathogens.',
    vocab: ['platelet', 'clot'],
    misconception: 'Platelets are not whole cells – they are fragments of larger cells.',
    q: mcq('What is the function of platelets?', [
      o('Help blood to clot', true, 'Correct.'),
      o('Carry oxygen', false, 'That is red blood cells.'),
      o('Make antibodies', false, 'Some white blood cells do that.'),
      o('Carry urea', false, 'Urea is dissolved in plasma.')
    ]) },
  { id: 'h_coronary', stop: 'coronary', tube: 'cor', cp: 2.7, ang: 0, rad: 0.45,
    title: 'Coronary artery',
    text: 'This artery runs over the surface of the heart and branches into the heart muscle. Ahead, its lumen is narrowed.',
    sf: 'It delivers oxygen and glucose so that the cardiac muscle cells can respire and keep contracting.',
    vocab: ['coronary artery', 'cardiac muscle'],
    misconception: 'Coronary circulation is a branch of the systemic circulation. Most red blood cells never pass through it.',
    q: mcq('Coronary circulation is part of…', [
      o('the systemic circulation – it branches from the aorta', true, 'Correct.'),
      o('the pulmonary circulation', false, 'Pulmonary circulation goes to the lungs.'),
      o('a third circuit that all blood passes through', false, 'Only some blood enters the coronary arteries.'),
      o('the lymphatic system', false, 'Not part of the GCSE circulatory system.')
    ]) },
  { id: 'h_plaque', stop: 'coronary', tube: 'cor', cp: 3.45, ang: 0, rad: 0.0,
    title: 'Fatty plaque (coronary heart disease)',
    text: 'In coronary heart disease, layers of fatty material (including cholesterol) build up inside the coronary arteries, narrowing them. Try to fly past it!',
    sf: 'The narrowed lumen reduces blood flow through the coronary artery, so the heart muscle receives less oxygen. The muscle cells cannot carry out enough aerobic respiration, which can cause chest pain; if the supply is cut off, heart muscle can be damaged (a heart attack).',
    vocab: ['coronary heart disease', 'plaque', 'cholesterol'],
    action: { label: 'Open Investigation C', investigation: 'C' }, action2: { label: 'Open the Cardiovascular Lab', lab: 'chd' },
    q: short('Explain how a build-up of fatty material in a coronary artery could cause a heart attack. (3 marks)', [
      'Fatty material narrows the coronary artery / lumen',
      'reducing blood flow to the heart muscle',
      'so less oxygen reaches the heart muscle (for respiration), so muscle cells are damaged / die'
    ], 'AO2') },
  { id: 'h_stent', stop: 'coronary', tube: 'cor', cp: 3.0, ang: 270, rad: 0.45,
    title: 'Stents',
    text: 'A stent is a small mesh tube placed inside a narrowed artery and expanded to hold it open. Try one in Investigation C, and compare treatments in the Cardiovascular Lab.',
    sf: 'Keeps the coronary artery open so blood flow – and oxygen supply – to the heart muscle is restored quickly.',
    vocab: ['stent'],
    misconception: 'A stent treats the narrowed section, but does not remove the cause. Fatty material can still build up elsewhere.',
    q: mcq('Which is a disadvantage of a stent?', [
      o('It requires a surgical procedure, with a risk of complications such as blood clots', true, 'Correct – fitting a stent involves surgery, and there is a risk of clots forming.'),
      o('It must be taken as a tablet every day', false, 'That describes statins.'),
      o('It takes years to have an effect', false, 'Stents work immediately.'),
      o('It increases cholesterol', false, 'Stents do not affect cholesterol.')
    ], 'AO1') },
  { id: 'h_statin', stop: 'coronary', tube: 'cor', cp: 2.9, ang: 60, rad: 0.45,
    title: 'Statins',
    text: 'Statins are drugs that reduce blood cholesterol levels. They are widely used to lower the risk of coronary heart disease.',
    sf: 'Less cholesterol in the blood slows down the rate at which fatty material is deposited in the arteries.',
    vocab: ['statin', 'cholesterol'],
    misconception: 'Statins do not unblock arteries that are already narrowed – they slow further build-up.',
    q: mcq('How do statins reduce the risk of coronary heart disease?', [
      o('They lower blood cholesterol, slowing fatty deposits', true, 'Correct.'),
      o('They dissolve existing plaque immediately', false, 'They slow deposition rather than removing plaque.'),
      o('They widen the artery like a stent', false, 'That is how a stent works.'),
      o('They increase heart rate', false, 'Statins do not act on heart rate.')
    ]) },
  { id: 'h_heart_muscle', stop: 'coronary', tube: 'cor', cp: 6.7, ang: 0, rad: 0.2,
    title: 'Cardiac muscle cells',
    text: 'Coronary capillaries pass between cardiac muscle cells (simplified here). Their colour dims if oxygen supply falls in Investigation C.',
    sf: 'Cardiac muscle cells contain many mitochondria for aerobic respiration, so they need a continuous supply of oxygen.',
    vocab: ['cardiac muscle', 'aerobic respiration'],
    q: mcq('What happens to heart muscle cells if their oxygen supply is cut off for a long time?', [
      o('They can be damaged or die because they cannot respire aerobically', true, 'Correct – this is a heart attack.'),
      o('They switch to photosynthesis', false, 'Animal cells cannot photosynthesise.'),
      o('Nothing – they store oxygen', false, 'Cells cannot store enough oxygen.'),
      o('They divide faster', false, 'Lack of oxygen damages cells.')
    ], 'AO2') },

  // ---------------- Checkpoint 9: body tissues ----------------
  { id: 'h_sys_cap', stop: 'syscap', tube: 'main', cp: 46.5, ang: 0, rad: 0.35,
    title: 'Capillary in a muscle',
    text: 'Arteries branch into narrower arterioles, then into capillaries that pass close to every cell. Then capillaries join up to form veins.',
    sf: 'Capillary walls consist of a single layer of endothelial cells (one cell thick), giving a short diffusion distance between blood and body cells. A narrow lumen squeezes red blood cells close to the wall. Huge numbers give a large surface area.',
    vocab: ['capillary', 'diffusion', 'surface area'],
    q: mcq('Why do capillaries not need thick walls?', [
      o('Blood pressure is lower in capillaries, and thin walls allow diffusion', true, 'Correct.'),
      o('They carry deoxygenated blood', false, 'Capillaries carry both, depending on where they are.'),
      o('They have valves', false, 'Capillaries have no valves.'),
      o('They are near the heart', false, 'Capillaries are everywhere in the body.')
    ], 'AO2') },
  { id: 'h_tissue_cells', stop: 'syscap', anchor: 'fibre', cp: 46.5, los: false,
    title: 'Respiring muscle cells',
    text: 'These striped fibres are muscle cells (simplified and enlarged). They respire constantly, using oxygen and glucose and producing carbon dioxide.',
    sf: 'Respiration keeps oxygen concentration low and carbon dioxide high in the cells, so both gases keep diffusing in the right direction.',
    vocab: ['aerobic respiration', 'concentration gradient'],
    q: mcq('During exercise, muscle cells respire faster. What happens to the concentration gradient for oxygen between blood and muscle?', [
      o('It becomes steeper, so oxygen diffuses into the muscle faster', true, 'Correct – cells use oxygen faster, lowering its concentration.'),
      o('It becomes less steep', false, 'Faster use of oxygen lowers its concentration in the cells.'),
      o('It reverses', false, 'Oxygen still moves into cells.'),
      o('It stays the same', false, 'The rate of use affects the gradient.')
    ], 'AO2') },
  { id: 'h_diffusion_tissue', stop: 'syscap', tube: 'main', cp: 47.3, ang: 180, rad: 0.35,
    title: 'Exchange with body cells',
    text: 'Here the direction is reversed compared with the lungs: oxygen (pale cyan dots) and glucose (green dots) leave the blood for the body cells, and carbon dioxide (amber dots) enters the blood. Dots are illustrative – molecules are far too small to see.',
    sf: 'Red blood cells turn darker red as oxyhaemoglobin releases oxygen where its concentration is low.',
    vocab: ['diffusion', 'oxyhaemoglobin', 'deoxygenated'],
    q: mcq('Which substance diffuses from body cells INTO the blood in capillaries?', [
      o('Carbon dioxide', true, 'Correct – it is a waste product of respiration.'),
      o('Oxygen', false, 'Oxygen diffuses out of the blood into cells.'),
      o('Glucose', false, 'Glucose diffuses from blood into cells.'),
      o('Haemoglobin', false, 'Haemoglobin stays inside red blood cells.')
    ]) },
  { id: 'h_cap_network', stop: 'syscap', tube: 'main', cp: 48.8, ang: 90, rad: 0.35,
    title: 'Back towards the heart',
    text: 'The capillaries join to form small veins, which join into larger veins. Follow the flow and you will return to the vena cava – completing a full circuit.',
    sf: 'Blood returns to the right side of the heart, ready to be pumped to the lungs again.',
    vocab: ['vein', 'capillary'],
    q: mcq('After leaving body capillaries, blood next passes through…', [
      o('veins, then the vena cava, then the right atrium', true, 'Correct – the loop is complete.'),
      o('arteries, then the aorta', false, 'Arteries carry blood away from the heart.'),
      o('the pulmonary vein', false, 'The pulmonary vein comes from the lungs.'),
      o('the left atrium', false, 'Deoxygenated blood from the body enters the right atrium.')
    ]) }
];

// ---------------- Advanced Exploration only (Beyond GCSE) ----------------
// Shown only in the Advanced Exploration pathway. They never count towards
// GCSE progress, and no GCSE question needs these names.
HOTSPOTS.push(
  { id: 'h_papillary', stop: 'rv', tube: 'main', cp: 12.3, ang: 160, rad: 0.7,
    title: 'Papillary muscles',
    text: 'Small cone-shaped muscles rising from the ventricle wall. The tendinous cords run from their tips to the edges of the valve flaps between the atrium and ventricle. (Their number and position are simplified here.)',
    sf: 'They contract with the ventricle, keeping the cords taut so the flaps cannot be pushed back into the atrium.',
    vocab: ['valve'],
    misconception: 'Papillary muscles do not open the valve. Valves open and close because of differences in blood pressure.',
    q: mcq('A valve flap is pushed shut by blood pressure. What do the cords and papillary muscles stop happening?', [
      o('The flap being pushed back too far, into the atrium', true, 'Correct – they stop the flap turning inside out, so the valve still prevents backflow.'),
      o('The flap opening at all', false, 'The flaps still open when pressure in the atrium is higher than in the ventricle.'),
      o('Blood entering the ventricle', false, 'Blood enters the ventricle through the open valve.'),
      o('The heart beating', false, 'The heartbeat is started by the pacemaker cells.')
    ], 'AO2') },
  { id: 'h_trabeculae', stop: 'lv', tube: 'main', cp: 35.6, ang: 150, rad: 0.8,
    title: 'Trabeculae carneae',
    text: 'The ridges and bridges of muscle on the inside of the ventricle walls are called trabeculae carneae ("fleshy beams"). The septal wall is smoother. (Their pattern here is simplified.)',
    sf: 'They are part of the ventricle’s muscular wall. Their exact roles are still studied; they are not needed for GCSE.',
    vocab: ['ventricle', 'cardiac muscle'],
    q: mcq('Which part of the heart wall contracts to pump blood out of the left ventricle?', [
      o('The thick layer of cardiac muscle', true, 'Correct – the muscular wall (including these ridges) contracts to pump blood into the aorta.'),
      o('The valves', false, 'Valves stop backflow; they do not pump.'),
      o('The septum only', false, 'The whole muscular wall of the ventricle contracts.'),
      o('The coronary arteries', false, 'These supply the muscle with blood; they do not pump.')
    ], 'AO1') }
);

/**
 * Curriculum classification of each hotspot.
 *   level  – the hotspot's content and the structure's name;
 *   qLevel – its quick-check question (often Core even when a name is only context);
 *   spec   – AQA 8461 statements it supports (see content/curriculum.js).
 */
const CLASS = {
  h_vein_valve: ['core', 'core', ['4.2.2.2e']], h_vein_wall: ['core', 'core', ['4.2.2.2e']], h_muscle_pump: ['support', 'core', ['4.2.2.2e']],
  h_rbc: ['core', 'core', ['4.2.2.3b', '4.2.2.3c']], h_plasma: ['core', 'core', ['4.2.2.3a', '4.2.2.3b']], h_vena_cava: ['core', 'core', ['4.2.2.2b']],
  h_ra: ['core', 'core', ['4.2.2.2a']], h_pacemaker: ['core', 'core', ['4.2.2.2d']], h_tricuspid: ['support', 'core', ['4.2.2.2a']],
  h_rv: ['core', 'core', ['4.2.2.2a']], h_chordae: ['beyond', 'support', ['4.2.2.2a']], h_pulm_valve: ['support', 'core', ['4.2.2.2a']],
  h_pa: ['core', 'core', ['4.2.2.2b']], h_artery_wall: ['core', 'core', ['4.2.2.2e']], h_double_circ: ['core', 'core', ['4.2.2.2a']],
  h_alveolus: ['core', 'core', ['4.2.2.2c']], h_lung_cap: ['core', 'core', ['4.2.2.2c', '4.2.2.2e']], h_gas_exchange: ['core', 'core', ['4.2.2.2c']],
  h_haemoglobin: ['core', 'core', ['4.2.2.3b']], h_pv: ['core', 'core', ['4.2.2.2b']], h_oxy_blood: ['core', 'core', ['4.2.2.2a']],
  h_la: ['core', 'core', ['4.2.2.2a']], h_bicuspid: ['support', 'core', ['4.2.2.2a', '4.2.2.4c']], h_lv: ['core', 'core', ['4.2.2.2a']],
  h_lv_wall: ['core', 'core', ['4.2.2.2a']], h_septum: ['core', 'core', ['4.2.2.2a']], h_aortic_valve: ['support', 'core', ['4.2.2.2a']],
  h_aorta: ['core', 'core', ['4.2.2.2b', '4.2.2.2e']], h_elastic: ['core', 'core', ['4.2.2.2e']], h_coronary_opening: ['core', 'core', ['4.2.2.2b']],
  h_wbc: ['core', 'core', ['4.2.2.3b', '4.2.2.3c']], h_platelet: ['core', 'core', ['4.2.2.3b']], h_coronary: ['core', 'core', ['4.2.2.2b', '4.2.2.4a']],
  h_plaque: ['core', 'core', ['4.2.2.4a']], h_stent: ['core', 'core', ['4.2.2.4b']], h_statin: ['core', 'core', ['4.2.2.4b']],
  h_heart_muscle: ['core', 'core', ['4.2.2.4a']], h_sys_cap: ['core', 'core', ['4.2.2.2e']], h_tissue_cells: ['support', 'support', ['4.2.2.2e']],
  h_diffusion_tissue: ['core', 'core', ['4.2.2.2e']], h_cap_network: ['core', 'core', ['4.2.2.2e']],
  h_papillary: ['beyond', 'beyond', ['4.2.2.2a']], h_trabeculae: ['beyond', 'beyond', ['4.2.2.2a']]
};
HOTSPOTS.forEach(hs => {
  const c = CLASS[hs.id];
  if (!c) throw new Error('Hotspot without curriculum classification: ' + hs.id);
  hs.level = c[0]; hs.spec = c[2]; hs.q.level = c[1]; hs.q.spec = c[2];
  hs.ext = hs.level === 'beyond'; // kept for older code paths
});

export const hotspotById = Object.fromEntries(HOTSPOTS.map(h => [h.id, h]));

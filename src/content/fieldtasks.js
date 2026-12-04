// Field tasks: short activities that can only be completed by observing or
// manipulating the 3D scene (timing, aiming, facing, staying, adjusting).
// Each has a scene step (checked live by ui/fieldtasks.js) and a follow-up
// question that uses what was observed.
const o = (t, ok, fb) => ({ t, ok: !!ok, fb });

export const FIELD_TASKS = [
  {
    id: 'ft_valve', stops: ['vein'], title: 'Catch the valve closing', kind: 'valve', ao: 'AO2',
    how: 'Watch the two-flap valve ahead of you. The leg muscles squeeze the vein every few seconds. Press “Record” once while the valve is OPEN and once while it is CLOSED.',
    q: { id: 'ft_valve_q', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'From your observations, when did the valve close?',
      options: [
        o('When the leg muscle relaxed and blood began to fall back down the vein', true, 'Correct – blood falling back fills the pockets of the valve flaps and pushes them shut, preventing backflow.'),
        o('When the leg muscle squeezed the vein', false, 'Look again: the squeeze pushes blood towards the heart, which pushes the flaps open.'),
        o('Every time the heart beat', false, 'Venous valves are not timed by the heartbeat; they respond to the blood flowing back.'),
        o('It stayed closed the whole time', false, 'Blood must pass through – the valve opens as blood moves towards the heart.')
      ] }
  },
  {
    id: 'ft_pacemaker', stops: ['ra'], title: 'Locate the natural pacemaker', kind: 'aim', target: 'h_pacemaker', hold: 1.0, ao: 'AO1',
    how: 'Look around the wall of the right atrium. Hold the natural pacemaker in the centre of your view (inside the circle) for one second.',
    q: { id: 'ft_pacemaker_q', type: 'mcq', ao: 'AO1', marks: 1, prompt: 'Where are the cells that control the natural resting heart rate?',
      options: [
        o('In the wall of the right atrium', true, 'Correct – a small group of cells in the right atrium wall acts as the natural pacemaker.'),
        o('In the wall of the left ventricle', false, 'Look at where you found it: you are in the right atrium.'),
        o('In the aorta', false, 'The aorta is an artery, not part of the heart wall.'),
        o('In the brain', false, 'The brain can change heart rate, but the pacemaker that sets the resting rate is in the heart.')
      ] }
  },
  {
    id: 'ft_wall', stops: ['rv', 'lv'], title: 'Probe the ventricle walls', kind: 'probe', targets: { rv: 'h_rv', lv: 'h_lv_wall' }, ao: 'AO3',
    how: 'Find the round window cut through the ventricle wall. Aim the probe (centre of the view) at it and press “Take reading”. Take one reading in the right ventricle and one in the left ventricle, and compare how deep each window is.',
    readings: { rv: { mm: '3–5 mm', label: 'Right ventricle wall' }, lv: { mm: '10–15 mm', label: 'Left ventricle wall' } },
    note: 'Readings are typical values for an adult heart, not measurements of this model.',
    q: { id: 'ft_wall_q', type: 'mcq', ao: 'AO3', marks: 1, prompt: 'Use your two readings. Which explanation is correct?',
      options: [
        o('The left ventricle wall is about three times thicker, so it can produce the higher pressure needed to pump blood around the whole body against greater resistance', true, 'Correct – the systemic circuit is much longer with more resistance than the short pulmonary circuit to the lungs.'),
        o('The left ventricle wall is thicker because it holds more blood', false, 'Both ventricles pump the same volume per beat. The difference is pressure, not volume.'),
        o('The right ventricle wall is thicker because the blood is deoxygenated', false, 'Check your readings – which wall was thicker?'),
        o('The walls are the same thickness', false, 'Compare your two readings again.')
      ] }
  },
  {
    id: 'ft_flow', stops: ['pa'], title: 'Which way is the blood flowing?', kind: 'face', hold: 1.5, ao: 'AO2',
    how: 'Watch the blood cells. Turn so that you face the direction the blood is flowing, and hold it for a moment. (Drag to look around, or use free look.)',
    q: { id: 'ft_flow_q', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'You are facing downstream, away from the right ventricle. What does this tell you about the pulmonary artery?',
      options: [
        o('It is an artery because it carries blood away from the heart, even though the blood is deoxygenated', true, 'Correct – vessels are named by the direction of flow relative to the heart, not by oxygen content.'),
        o('It should be called a vein because the blood is deoxygenated', false, 'A common misconception: arteries are defined by carrying blood away from the heart.'),
        o('It carries blood towards the heart from the lungs', false, 'You were facing away from the heart, towards the lungs.'),
        o('Blood flows both ways in it', false, 'The pulmonary valve stops blood flowing back into the ventricle.')
      ] }
  },
  {
    id: 'ft_capillary', stops: ['syscap'], title: 'Watch exchange through a thin wall', kind: 'stay', hold: 8, ao: 'AO2',
    how: 'Stay inside the capillary for 8 seconds. Watch the red blood cells squeeze through in single file and the particles crossing the thin wall to the muscle cells.',
    q: { id: 'ft_capillary_q', type: 'mcq', ao: 'AO2', marks: 1, prompt: 'Why does the capillary wall help oxygen and glucose to reach the muscle cells quickly?',
      options: [
        o('It is a single layer of thin endothelial cells, so the diffusion distance is short', true, 'Correct – a short diffusion pathway means substances diffuse quickly between blood and cells.'),
        o('It is thick and muscular, so it pumps substances out', false, 'That describes an artery wall. Capillary walls have no muscle layer.'),
        o('It has valves that push the oxygen out', false, 'Capillaries have no valves; substances move by diffusion.'),
        o('Red blood cells leave the capillary to deliver oxygen', false, 'The red blood cells stay inside the capillary; oxygen diffuses out of them.')
      ] }
  },
  {
    id: 'ft_coronary', stops: ['coronary'], title: 'Healthy vs narrowed coronary artery', kind: 'narrow', ao: 'AO3',
    how: 'Use the slider to change the fatty plaque in the artery in front of you. Look at the artery when it is healthy (0–10%) and when it is badly narrowed (70% or more). Watch the space for the blood cells.',
    q: { id: 'ft_coronary_q', type: 'mcq', ao: 'AO3', marks: 1, prompt: 'What did narrowing the coronary artery do, and why does it matter?',
      options: [
        o('The lumen became narrower, so less blood – and so less oxygen – can reach the heart muscle', true, 'Correct – heart muscle cells then cannot respire aerobically enough; this is coronary heart disease.'),
        o('The wall became thinner, so blood leaked out', false, 'The fatty material builds up inside the wall and narrows the lumen.'),
        o('Blood flowed faster, so the heart muscle got more oxygen', false, 'Narrowing reduces the volume of blood that can flow to the heart muscle.'),
        o('There was no change in the blood supply', false, 'Compare the two states again – look at the space for the cells.')
      ] }
  }
];

export const fieldTaskById = Object.fromEntries(FIELD_TASKS.map(t => [t.id, t]));
export const fieldTasksForStop = (stopId) => FIELD_TASKS.filter(t => t.stops.includes(stopId));

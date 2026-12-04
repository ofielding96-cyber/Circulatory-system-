# Changelog

## Version 2.0 – refinement release

Version 2 improves the existing app. Every v1 feature is kept: guided and free modes, hotspots, challenges, journal, AO questions, investigations, badges, progress, journal export, accessibility settings, the dark navy/teal interface and GitHub Pages compatibility. Saved v1 progress is migrated automatically.

### Science corrections (AQA 8461 §4.2)
- **Venous valves moved into a new first stop, "Vein in the leg".** The vena cava no longer shows a pocket valve. Text now says that *many* veins (for example in the legs) have valves, not all veins.
- A leg-muscle pump squeezes the leg vein. The two-cusp valves open while blood is pushed towards the heart and close as it starts to fall back.
- Text now states explicitly that:
  - arteries carry blood away from the heart and veins carry it towards the heart, whatever its oxygen content;
  - capillary walls are a single layer of thin endothelial cells;
  - the left ventricle produces higher pressure to overcome the greater resistance of the systemic circulation;
  - the coronary arteries branch from the aorta as part of the systemic circulation;
  - the natural pacemaker is in the wall of the right atrium.
- Also corrected: the wording on how plasma carries CO₂, the venae cavae description, the pulmonary-vein misconception text, the alveolus description, and the particle colour descriptions. The glossary entries for *vein* and *capillary* were updated.
- AO labels reviewed:
  - changed to AO2: q5_2 (emphysema), q6_2 (colour code), e_d3;
  - changed to AO1: q7_1, e_e1, e_a5.

  Mark totals are unchanged.

### Red blood cells
- New closed, indexed biconcave geometry. The poles and the ring seam are shared vertices, so there are no holes, slits or seams; a check found 0 non-manifold edges. Smooth normals throughout, with a centre thickness of about 0.2 and a rim thickness of about 0.66 of the radius.
- Less glossy (roughness 0.72), with varied orientation. Cells stretch slightly into a parachute shape as they squeeze through capillaries. Instancing is kept.
- Cells thin out near hotspots and valves (except in capillaries, where the cells are the subject) and fade smoothly near the camera.

### Lighting and materials
- Neutral tone mapping at exposure 1.0, a softer hemisphere light, a warm headlamp and lower chamber fill lights.
- Less specular and rim glow, subtle organic mottling on the walls, lighter fog in the dark vessels, and opaque lung tissue to replace the stacked transparent layers.
- Deoxygenated blood is shown dark red and oxygenated blood bright red. O₂ is pale cyan, CO₂ amber and glucose green. The particles are solid outlined dots and are no longer additive glows.

### Anatomical environments
- **Heart:**
  - the septum bulges into the crescent-shaped right ventricle, and the left ventricle is round and thicker-walled;
  - trabeculae;
  - correct valve phases;
  - the venous valves are timed by the muscle pump.
- **Vessels:**
  - arteries have ring-like folds in their lining and round lumens;
  - veins are slightly flattened and darker;
  - the leg vein has a muscle-pump squeeze;
  - **real branch openings** (aortic arch branches, the descending aorta, the pulmonary artery bifurcation, vena cava tributaries and pulmonary vein joins) are cut into the wall, with short side branches to reduce repetition.
- **Lungs:** clusters of rounded alveoli at the ends of small ducts, opaque so the air spaces are distinct from the capillary net. The blood → alveolus pathway is clear.
- **Systemic capillaries:** muscle fibres with nuclei, a thin capillary wall, single-file cells, and O₂ and glucose leaving the blood while CO₂ enters it. A legend now includes glucose.

### Anatomical mode (new)
- Opened with the **Anatomy** button or the **V** key. It shows an external, rotatable and zoomable **schematic** model of the heart and double circulation, labelled "Schematic model – not to scale".
- The model shows:
  - chambers built as muscular shells, with an optional **frontal cutaway** that reveals the wall thickness (a thick left ventricle, thin right ventricle and thin atria) and the septum;
  - valve rings, the great vessels, aortic arch branches, coronary arteries, lungs, a body capillary bed, a leg vein with valves and a blinking natural pacemaker.
- **"You are here"** marker, which updates for every region, including the coronary branch, with a plain-English location sentence.
- **Flow arrows** animate in the direction of flow. They are colour-coded red (oxygenated) and blue (deoxygenated), with a note that the blue is only a code.
- Labels can be toggled and are automatically decluttered. There are Heart and Whole-circulation presets and a **Return to immersive view** button.
- The immersive renderer pauses while the anatomical view is open.

### Hotspot usability
- Labels are placed in screen space on the right, left, top or bottom, without overlapping each other or the UI panels, and stay inside the viewport.
- Distance bands: full marker and label when near, marker only at mid range, and a compact marker when far.
- Line-of-sight occlusion. Priority goes to undiscovered and nearer hotspots, with at most four labels at once.
- New and Seen states use different colours plus a "New ·" / "✓ Seen ·" text prefix, so colour is not the only cue.

### Field tasks (new)
Six tasks can only be completed by observing or manipulating the 3D scene. Each has a follow-up question.

| Stop | Task |
|---|---|
| Leg vein | Record the valve once open and once closed (timing). |
| Right atrium | Hold the natural pacemaker in the centre of the view. |
| Right and left ventricles | Aim the probe at each wall and take readings, then compare them. |
| Pulmonary artery | Turn to face downstream (flow direction). |
| Body capillaries | Stay and watch exchange through the one-cell-thick wall. |
| Coronary artery | Use a slider to change the plaque in the scene; view it healthy and ≥70 % narrowed. |

Field tasks count towards progress and appear in the journal's task list and observations.

### Field journal
- The observations cards are split into **Collected information** (facts from discovered hotspots, collapsible) and **My own observations** (field-task records, the pupil's writing and help).
- Key vocabulary is highlighted, with the definition shown on hover or focus.
- Clickable **sentence starters**.
- Expandable **"Help me explain"** key ideas.
- An optional **syllable breakdown** toggle in the Vocabulary tab.

### Expedition modes (new)
- **Express (15–20 min):**
  - 9 stops on the essential route;
  - 15 key hotspots;
  - 3 field tasks.
- **Core (35–45 min):**
  - all 12 stops and every hotspot;
  - all 6 field tasks;
  - the checkpoint challenges;
  - exam sections A–B.
- **Full (extended):**
  - everything in Core;
  - Investigations A–C and all exam sections.
- Chosen in the intro or in Settings. Guided Next and Previous follow the chosen route, and other stops are marked "extra" (optional). Progress, the certificate checklist and the certificate text follow the chosen mode.

### Other
- Progress is stored under a new key (`bloodstreamExpedition.progress.v2`), and v1 saves are migrated: stop indices shift by one for the new leg-vein stop.

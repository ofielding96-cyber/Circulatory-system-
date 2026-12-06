# Changelog

## Version 3.1 – AQA curriculum compliance and scientific quality assurance

Version 3.1 is a targeted compliance and accuracy release for AQA GCSE Biology 8461, 4.2.2.2–4.2.2.4, with supporting links to 4.2.2.6. It does not change the graphics. Every v3 feature is kept, and saved progress from v3 loads unchanged. The full audit, with every KEEP / ADAPT / RECLASSIFY / CORRECT / ADD / REMOVE decision, is in [docs/CURRICULUM_AUDIT.md](docs/CURRICULUM_AUDIT.md). The coverage matrix is in [docs/SPEC_COVERAGE.md](docs/SPEC_COVERAGE.md).

### Curriculum classification and pathways
- Every hotspot and every question is classified as **GCSE Core**, **Supporting context** or **Beyond GCSE**. Classification is per learning point: a hotspot about a named valve is Supporting context, while its question about backflow is GCSE Core. AQA marks nothing in these sections as Higher Tier, so no Higher Tier content was invented.
- Level tags appear on hotspot cards, on every question (next to the AO tag), in the glossary and in the Lab.
- New **pathway** choice (intro and Settings), independent of Express / Core / Full:
  - **GCSE Expedition** (default) hides optional Beyond-GCSE hotspots;
  - **Advanced Exploration** shows them.
- Beyond-GCSE content never counts towards the progress percentage, checkpoint hotspot totals, the Keen Observer badge or the certificate.
- New optional hotspots: papillary muscles and trabeculae carneae (Advanced Exploration only).

### Scientific corrections
- Wall thickness (atria, ventricles) is now explained by the **pressure needed to overcome resistance**, not by distance. This applies to hotspots, mark schemes, Investigation A and journal help.
- Falling blood pressure along the circulation is explained by **resistance** (arterioles, capillaries).
- Valves are described as **passive**: pushed open by a higher pressure behind and shut by a higher pressure in front. Semilunar valves open once ventricular pressure exceeds arterial pressure.
- The septal defect question now gives a scenario with one stated direction (AO2), not an ambiguous "which way?".
- Capillaries are described as the vessels specialised for exchange, with no absolute claims about arteries and veins.
- White blood cells: several types with different jobs, and not every one does phagocytosis and antibody production. Platelets: clotting prevents excessive blood loss and reduces pathogen entry.
- The field-task LV wall reading now matches Investigation A (8–12 mm). Both are labelled as typical values, not measurements of the model.
- Valve names were removed from GCSE question stems and correct answers (they are Supporting context only).

### Cardiovascular Treatment Lab (new)
Open it from the **Lab** toolbar button, the checkpoint 8 (aorta and coronary) panel, the plaque hotspot or Investigation C. It has nine sections:
1. **Coronary heart disease:** artery cross-sections (healthy / narrowed / stent) and a stents vs statins table. Statins slow fatty deposit and do not remove plaque quickly.
2. **Faulty valves:** an animated valve in three states (normal / cannot open fully / cannot close fully), with an illustrative "blood moved forwards" meter. Stenosis and regurgitation are tagged as optional terms.
3. **Replacement valves:** rotatable procedural mechanical (bileaflet) and biological (three-cusp) valves, a comparison of durability, clots, anticoagulants and further surgery, and an explicit "no single best valve".
4. **Heart transplants:** donor heart, or heart and lungs, as a fictional patient pathway, with benefits, risks, rejection, immunosuppressants and monitoring.
5. **Artificial hearts:** a simplified pump model; bridge to transplant or rest to aid recovery; risks (clots, infection, mechanical failure, power); TAH vs VAD as Supporting context.
6. **Evaluate treatments:** a fictional patient, evidence sorting and an original 6-mark evaluation with indicative content and level descriptors. It is self-assessed, with no keyword marking.
7. **Blood under the microscope and blood products:** genuine licensed micrographs (attributed and labelled "Real micrograph"), identification from unfamiliar photographs, plasma transport, and a blood-products benefits/risks evaluation (WS 1.5).
8. **Blood-flow maths:** rate = volume ÷ time and its rearrangements, unit conversion, before/after narrowing from a table and graph, and an optional cardiac output question (formula supplied, Beyond GCSE). A note distinguishes flow rate from velocity.
9. **Supporting module: risk factors (4.2.2.6):** an invented bar chart and scatter diagram, correlation vs causation and confounding variables.

All patients are fictional, all data are invented and labelled as such, and nothing is individual medical advice.

### Assessment
- New **numeric** question type: number input with unit, tolerance, hint and worked solution; full marks first time, one mark fewer after a retry.
- New exam section **G. Treating cardiovascular disease** (Full), including a 6-mark transplant vs artificial heart evaluation.
- New checkpoint 8 question on faulty valves.
- AO corrections: unfamiliar scenarios are AO2, and AO3 is kept for analysis and evaluation.
- Lab sections count towards progress and the certificate in Core and Full. Express is a documented revision subset.
- New badge: **Treatment Evaluator**. The report export includes Lab marks and written Lab answers.

### Coronary consistency
- The coronary stop is labelled as a **detour into a side branch** (navbar, minimap legend and tooltip, journal help). Only some blood leaving the aorta enters the coronary arteries.

### Blood cells
- The specimen inspector has a **📷 Real micrographs** tab, and its 3D cells are labelled "Simulated 3D model".

### Vocabulary and accessibility
- 20 new glossary terms with level tags, syllable breakdowns and word parts (e.g. *anti-* + *coagulate*). Lab terms unlock when the Lab is used.
- Lab sections, charts and micrographs have text alternatives. The Lab uses the existing modal (keyboard focus trap, Esc to close), honours reduced motion and Pause biology, and adapts to narrow screens.

### Investigations
- A: the calliper values are typical reference values, not measured from the model.
- C: labelled as an illustrative model that is not clinically validated. Links to the Lab.
- All three note that they are not AQA required practicals.

### Respiratory content
- The pulmonary and alveolar environments are kept as they were. Trachea, bronchi and ventilation are intentionally allocated to the future **Respiratory Expedition**; no new respiratory content was added.

### Testing
- `npm test`: 14 static checks of the curriculum content. They check levels, AOs, no optional terms in GCSE correct answers, no distance-based wall explanations, no statin-removes-plaque claims, well-formed questions, numeric answers against worked solutions, unique ids and 4.2.2.4 coverage.
- `tests/e2e/v31.cjs`: a headless browser test of the pathways, level tags, every Lab section, numeric marking, micrograph loading and attribution, 6-mark self-assessment, the coronary panel link, the specimen inspector and old-save compatibility.

## Version 3.0 – anatomical realism and immersion

Version 3 refines version 2; it is not a rebuild. Every v2 feature is kept: the field tasks (including the leg-vein valve task), assessments, journal, investigations, hotspots, badges, progress, accessibility settings, Express/Core/Full modes and GitHub Pages compatibility. Saved progress carries over unchanged.

### Heart chambers
- **Chamber walls:**
  - irregular, lumpy chamber walls in place of smooth tubes;
  - the vessel-lining cell pattern is faded inside the chambers, replaced by muscle-coloured, streaky fibre shading.
- **Trabeculae carneae:**
  - muscular ridges and free-standing bridges on the ventricle walls;
  - kept off the smoother septal surface and clear of valves and windows;
  - they beat with the wall.
- **Atria:** a right atrial auricle pouch with comb-like pectinate ridges.
- **Papillary muscles and chordae tendineae:**
  - papillary muscles rise from the ventricle walls, with chordae tendineae running to the edges of the tricuspid and bicuspid leaflets;
  - the cords tighten and slacken as the valves close and open, and the muscles contract with the ventricles;
  - the semilunar (pulmonary and aortic) valves have **no** chords.
- **Wall-thickness windows:** a round cut through the free wall of each ventricle shows the depth of muscle down to the yellow fatty outer surface. The left window is about three times deeper than the right.
  - The **Probe the ventricle walls** field task and the right and left ventricle hotspots now point at these windows.
- Extra structures are tagged "Beyond GCSE" where named. They do not add required vocabulary.

### Biological scale
- New **viewing-scale panel** with three levels, set automatically by region:
  - **Organ:** chambers and large vessels. Cells are drawn about a third of capillary size, and about 40 % fewer are drawn.
  - **Tissue:** the leg vein and coronary artery.
  - **Cellular:** capillaries.
- Each change is announced with a highlighted panel and a short message. Pupils can fix a level or return to Auto. The panel always says that cells are drawn enlarged.
- **Specimen inspector** ("Inspect cells"):
  - rotatable red blood cell, white blood cell (lobed nucleus visible through the membrane) and platelet, with labels and GCSE facts;
  - a **Compare sizes** tab showing all three at true relative size (≈ 7–8 µm, 10–15 µm, 2–3 µm).
- **Pause biology** (button or **B**):
  - freezes the heartbeat, valves, leg muscle pump, blood cells and diffusion particles on a separate biological clock;
  - pupils can still move, look and open hotspots;
  - the capillary "watch exchange" field task waits while paused.

### Blood cells
- The v2 biconcave geometry is unchanged.
- Cells in large vessels travel in fixed lanes and are spawned clear of the cell ahead, so they rarely pass through one another.
- Re-activated and newly spawned red cells fade in instead of popping into place. In the test run, **no overlapping red cells** were measured in the lung or body capillaries.
- The camera fade (cells shrink away before they reach the viewer) is kept.

### Lungs and body capillaries
- **Lungs:** each alveolus is wrapped in a denser, branching capillary network, with meandering vessels and cross-links, in place of three separate arcs.
- **Body capillaries:**
  - the space around the muscle cells is tinted as tissue fluid, and the legend says so;
  - red blood cells stay inside the vessel.
- **Magnified cross-sections** (button in the particle legend), as animated diagrams:
  - **Lung:** air in the alveolus | alveolar wall (one thin cell) | capillary wall (one thin cell) | plasma | red blood cell. O₂ moves into the blood and CO₂ into the air, with the short diffusion distance marked.
  - **Body:** muscle cell (with mitochondria) | tissue fluid | capillary wall | plasma | red blood cell. O₂ and glucose move to the muscle cell and CO₂ moves into the blood.
  - Both have a pause button and an "illustrative, not to scale" note.

### Anatomical view
- **Display:** a larger window and viewer.
- **Model:**
  - irregular chamber surfaces;
  - atrial auricles;
  - lobed lungs (three lobes on the right, two on the left with a notch for the heart);
  - a trachea and main bronchi.
- **New controls:**
  - **Transparent heart**;
  - **circuit selector** (Both / Pulmonary / Systemic), which dims the other circuit and hides its flow arrows.
- **Highlighting:** the structure you are in glows.
- **Labels** sit on leader lines, pushed out from the model, so they no longer cover the structures they name.
- No external GLB/GLTF model is used, because no verified licensed source was available. The model is still generated in code.

### Performance
- In a software-rendering comparison against v2, an early v3 build was about 25 % slower in the heart chambers. The cause was extra texture tiling, which was removed. The frame rate now matches v2 within measurement noise.
- The new chamber shading runs only inside chambers. The Low quality setting builds fewer trabeculae and a lighter lung capillary net.

### Remaining simplifications
See README §5. In short:
- the chambers still follow one tube-shaped path;
- trabeculae, pectinate ridges, papillary muscles and chords are procedural approximations;
- cell size follows the region rather than each cell, and no level is to scale;
- cells are not collision-tested against valves or the plaque;
- the alveolar–capillary barrier and the tissue-fluid layer are drawn in detail only in the cross-sections;
- the anatomical view remains a schematic.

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

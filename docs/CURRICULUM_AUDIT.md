# Bloodstream Expedition V3.1 – AQA curriculum audit and quality assurance report

**Specification:** AQA GCSE Biology 8461, 4.2.2.2 *The heart and blood vessels*, 4.2.2.3 *Blood*, 4.2.2.4 *Coronary heart disease: a non-communicable disease*, with supporting links to 4.2.2.6 (risk factors), diffusion (4.1.3.1) and aerobic respiration (4.4.2.1).

**Method:**
- The audit was made against the specification text from the AQA website (8461 specification, section 4.2.2), not against the README.
- Every hotspot, challenge question, exam question, field task and investigation in `src/` was read and checked statement by statement.
- No statement in 4.2.2.2–4.2.2.4 is marked as Higher Tier (HT) only, so no Higher Tier content has been invented. The `higher` level exists in `src/content/curriculum.js` only so that it matches other Biology Expeditions; it is unused here, and a test (`npm test`) fails if anything is tagged with it.

**Classification levels (applied per learning point and per question, not per hotspot):**

| Level | Meaning | Counts towards progress / certificate? |
|---|---|---|
| GCSE Core | Required for Foundation and Higher Tier | Yes |
| GCSE Higher Tier | Higher only (not used: none in these sections) | – |
| Supporting context | Accurate background that helps understanding; need not be memorised (e.g. valve names) | Yes (only questions that test core ideas) |
| Beyond GCSE | Optional enrichment (e.g. chordae tendineae, papillary muscles, trabeculae, stenosis) | **Never** |

**Pathways** (separate from Express / Core / Full lengths):
- **GCSE Expedition** (default): all compulsory content; Beyond GCSE hotspots are hidden.
- **Advanced Exploration:** also shows the Beyond GCSE hotspots and an optional cardiac-output question. These never change the percentage, badges, checkpoint totals or certificate.

---

## 1. Specification mapping table

Status key: ✅ fully covered and assessed · ◐ partially covered (reason given) · ➜ allocated to another expedition.

| Spec ref | Required knowledge | Existing coverage (before V3.1) | Source file | Hotspot / activity id | Assessment evidence | Action | Final status |
|---|---|---|---|---|---|---|---|
| 4.2.2.2 | Heart is an organ that pumps blood around the body in a double circulatory system | Guided route, 9 checkpoints | `content/stops.js`, `content/hotspots.js` | h_double_circ, route | q4_2, e_b1 (sequence), e_c1 | KEEP | ✅ |
| 4.2.2.2 | Right ventricle pumps blood to the lungs (gas exchange); left ventricle pumps blood around the body | RV/LV hotspots | `hotspots.js` | h_rv, h_lv, h_lv_wall | q7_1, q7_2, invA_q | CORRECT (wall explanation used "longer distance"; now pressure / resistance) | ✅ |
| 4.2.2.2 | Atria receive blood; ventricles pump; wall thickness | RA hotspot said atria walls thin because short distance | `hotspots.js`, `journalhelp.js` | h_ra, h_rv, h_lv_wall | q7_1 (mark points corrected), Inv A | CORRECT | ✅ |
| 4.2.2.2 | Separation of oxygenated and deoxygenated blood | Septum hotspot | `hotspots.js` | h_septum | h_septum_q (rewritten as an AO2 scenario: one stated defect direction) | CORRECT + reclassify AO3→AO2 | ✅ |
| 4.2.2.2 | Valves prevent backflow (valve names NOT required) | Valve hotspots used names in questions | `hotspots.js`, `questions.js`, `journalhelp.js` | h_tricuspid, h_pulm_valve, h_bicuspid, h_aortic_valve, ft_valve | q3_2 (reworded without names), valve hotspot questions | RECLASSIFY names → Supporting context; ADAPT questions; CORRECT valve timing (passive, pressure-driven) | ✅ |
| 4.2.2.2 | Vessels: aorta, vena cava, pulmonary artery, pulmonary vein, coronary arteries | Hotspots at each | `hotspots.js` | h_aorta, h_vena_cava, h_pa, h_pv, h_coronary, h_coronary_opening | e_a1, q4_1, q6_1, q8_3, e_e1 | KEEP | ✅ |
| 4.2.2.2 | Coronary arteries supply the heart muscle (branch of the systemic circulation) | Coronary stop | `stops.js`, `app.js`, `minimap.js` | coronary stop, h_coronary_opening | q8_3, lab_chd1 | ADAPT: "detour into a side branch" label in navbar, minimap legend and tooltip, journal idea | ✅ |
| 4.2.2.2 | Natural pacemaker in the right atrium; artificial pacemakers are electrical devices | Pacemaker hotspot + field task | `hotspots.js`, `fieldtasks.js` | h_pacemaker, ft_pacemaker | q2_1, e_a4 | KEEP | ✅ |
| 4.2.2.2 | Lungs: trachea, bronchi | Visible in the anatomy view only | `ui/anatomy.js` | – | – | Per the revised brief: no new content; allocated to the **Respiratory Expedition** | ➜ |
| 4.2.2.2 | Lungs: alveoli and capillary network; adaptations for gas exchange; O₂/CO₂ diffusion | Lung environment | `hotspots.js`, `crosssection.js` | h_alveolus, h_lung_cap, h_gas_exchange, ft_capillary | q5_1, q5_2, c5 | KEEP; lung capillary misconception CORRECTED (capillaries are the vessels specialised for exchange) | ✅ (exchange) / ➜ (ventilation) |
| 4.2.2.2 | Arteries, veins, capillaries: structure related to function | Vessel hotspots, Inv B, cross-sections | `hotspots.js`, `investigations.js` | h_artery_wall, h_vein_wall, h_vein_valve, h_sys_cap, h_cap_network, Inv B | q9_1, q9_2, e_a3, e_a5 (wording corrected), e_d1–3 | KEEP; CORRECT absolutes ("artery walls are too thick for diffusion" → capillaries are the vessels specialised for exchange) | ✅ |
| 4.2.2.2 (MS 1a, 1c) | Rate calculations for blood flow | One rate question (q9_3) | `questions.js`, `content/treatments.js` | Lab: Blood-flow maths | lab_m1 (rate), lab_m2 (volume), lab_m3 (time), lab_m4 (units), lab_m5 (before/after narrowing %), lab_m6 (table/graph), e_g5, q9_3 | ADD numeric question type with worked solutions | ✅ |
| 4.2.2.3 | Blood is a tissue: plasma with RBC, WBC, platelets suspended | Plasma and cell hotspots | `hotspots.js` | h_plasma, h_rbc, h_wbc, h_platelet | q1_1, e_a2 | KEEP | ✅ |
| 4.2.2.3 | Plasma transports CO₂, products of digestion, urea, hormones | h_plasma | `hotspots.js`, `vocab.js` | h_plasma | lab_c3 | ADD question | ✅ |
| 4.2.2.3 | RBC: O₂, haemoglobin, biconcave, no nucleus | h_rbc, h_haemoglobin, specimen inspector | `hotspots.js`, `ui/scale.js` | h_rbc, h_haemoglobin | q1_1, lab_c1 | KEEP | ✅ |
| 4.2.2.3 | WBC: part of immune system (phagocytosis, antibodies, antitoxins) | h_wbc implied every WBC does everything | `hotspots.js`, `ui/scale.js` | h_wbc, specimen inspector | lab_c2 | ADAPT: "several types with different jobs; not every WBC does all of these" | ✅ |
| 4.2.2.3 | Platelets: fragments; clotting | h_platelet | `hotspots.js` | h_platelet | e_a2, lab_c5 | ADAPT: added preventing excessive blood loss and reducing pathogen entry | ✅ |
| 4.2.2.3 (WS 3.5, AT 7) | Recognise blood cells in a photograph or diagram; explain adaptations | Simulated 3D models only | `ui/micrographs.js`, `ui/scale.js` | Specimen inspector "📷 Real micrographs" tab; Lab "Blood under the microscope" | lab_c1, lab_c2, lab_c5 (unfamiliar real micrographs) | ADD licensed micrographs with attribution and a real-vs-simulated label | ✅ (one source photograph; see limitations) |
| 4.2.2.3 (WS 1.5) | Evaluate risks related to the use of blood products | None | `content/treatments.js` | Lab: blood products table | lab_c4 (4-mark evaluation, self-assessed) | ADD | ✅ |
| 4.2.2.4 | CHD: fatty material in coronary arteries reduces blood flow and oxygen to heart muscle | Coronary stop, plaque, Inv C | `hotspots.js`, `investigations.js` | h_plaque, h_heart_muscle, ft_coronary, Inv C | q8_1, e_e2, lab_chd1 | KEEP; h_plaque links to aerobic respiration | ✅ |
| 4.2.2.4 | Stents keep coronary arteries open | h_stent, Inv C | `hotspots.js`, `ui/treatmentlab.js` | h_stent, Lab CHD | q8_2, e_e3, lab_e1, lab_e2 | KEEP; question reclassified AO1 | ✅ |
| 4.2.2.4 | Statins reduce cholesterol, slowing the rate of fatty material deposit | h_statin, Inv C | `hotspots.js`, `treatments.js` | h_statin, Lab CHD | lab_chd2 (misconception: statins do not remove plaque quickly), e_g1 | KEEP + ADD; test checks no text says statins remove plaque | ✅ |
| 4.2.2.4 | Faulty valves: cannot open fully or leak; consequences | Not covered | `ui/treatmentlab.js` | Lab: Faulty heart valves (interactive normal / cannot open / cannot close, illustrative output meter) | lab_v1, lab_v2, q8_4, e_g2 | ADD (stenosis/regurgitation tagged Beyond GCSE) | ✅ |
| 4.2.2.4 | Replacement biological or mechanical valves | Not covered | `ui/treatmentlab.js`, `treatments.js` | Lab: Replacement valves (rotatable procedural models, comparison table, "no single best valve") | lab_r1, lab_r2 (evaluation), e_g3 | ADD | ✅ |
| 4.2.2.4 | Heart failure: donor heart, or heart and lungs transplant | Listed as a "further improvement" only | `ui/treatmentlab.js` | Lab: Heart transplants (fictional pathway, benefits and risks) | lab_t1, lab_t2, e_g4 | ADD | ✅ |
| 4.2.2.4 | Artificial hearts: keep patient alive while waiting for a transplant, or allow the heart to rest | Not covered | `ui/treatmentlab.js` | Lab: Artificial hearts (simplified pump, benefits, risks; TAH vs VAD as Supporting context) | lab_a1, lab_a2, e_g6 | ADD | ✅ |
| 4.2.2.4 (WS 1.3, 1.4) | Evaluate advantages and disadvantages of drugs, mechanical devices or transplant | Stents vs statins only | `treatments.js` | Lab: Evaluate treatments (fictional patient, evidence sorting) | lab_e1 (evidence), lab_e2 (original 6-mark, levels, self-assessed), e_g6 (6-mark transplant vs artificial heart), lab_r2 | ADD | ✅ |
| 4.2.2.6 (supporting) | Risk factors; diet, smoking, exercise; correlation vs causation; interacting factors (MS 2c, 2g, 4a) | Not covered | `ui/treatmentlab.js` | Lab: Supporting module (fictional bar chart and scatter diagram, confounders) | lab_k1–lab_k4 | ADD as a clearly labelled supporting module | ✅ (supporting) |
| – | Investigations A, B, C | Present | `ui/investigations.js` | Inv A, B, C | invA_q, invB_q, invC_q | ADAPT notes: A shows typical values not measured from the model; C illustrative and not clinically validated; none is an AQA required practical | ✅ |

## 2. Decision log (every KEEP / ADAPT / RECLASSIFY / CORRECT / ADD / REMOVE)

### CORRECT (scientific accuracy)
1. **h_ra, h_rv, q7_1, Inv A question, journal help c2:** ventricle and atrium wall thickness was explained by *distance*. Corrected to the **pressure needed to overcome the resistance** of the circuit (systemic higher than pulmonary).
2. **h_aorta feedback:** pressure falls along the systemic circulation because of **resistance** in arterioles and capillaries, not distance travelled.
3. **h_tricuspid, h_pulm_valve, h_aortic_valve, journal help c3:** valves now described as **passive**: pushed open when pressure behind is higher and shut when pressure in front is higher. Semilunar valves open once ventricular pressure exceeds arterial pressure; they are not open throughout contraction.
4. **h_septum question:** "which way does blood flow through a hole in the septum?" had no single correct answer. It now gives a scenario (deoxygenated blood passes right → left), notes that other defects differ, and is AO2.
5. **h_lung_cap misconception and e_a5 feedback:** removed absolutes. Capillaries are the vessels specialised for exchange.
6. **ft_wall reading:** LV value changed from 10–15 mm to **8–12 mm** to match Investigation A. Both are labelled as typical values.
7. **h_wbc / specimen inspector:** no longer implies every WBC does phagocytosis and makes antibodies.

### RECLASSIFY
8. Valve names (tricuspid, bicuspid/mitral, pulmonary, aortic, semilunar, atrioventricular) → **Supporting context**. Their hotspot questions test only the core idea (preventing backflow).
9. h_chordae → **Beyond GCSE** content with a Supporting-context question. h_muscle_pump, h_tissue_cells → Supporting context.
10. AO corrections: h_septum_q AO3→AO2; h_coronary_opening_q →AO2; h_stent_q →AO1; q8_2 AO3→AO1 (sorting statements is recall, not evaluation).
11. "Atrioventricular valve" and "semilunar valve" glossary entries → Beyond GCSE tags.

### ADAPT
12. q3_2 reworded without valve names ("the valve between the right atrium and ventricle"; "the valve into the pulmonary artery").
13. Hotspot cards: the single "Beyond GCSE" tag replaced by level tags for the content and for the question. Cards at Supporting/Beyond level explain that the question tests core ideas only.
14. Coronary: labelled as a **detour into a side branch** in the navbar, minimap legend and tooltip and journal help, so it is not presented as every cell's route.
15. Journal model answer: valve names replaced by "(valve)", with a note that names are not needed.
16. Keen Observer badge, checkpoint hotspot totals, the progress percentage and the certificate now count GCSE hotspots only.
17. Express description now states that it is a revision subset and does not give complete coverage.

### ADD
18. **Cardiovascular Treatment Lab** (`src/ui/treatmentlab.js`, `src/content/treatments.js`) with 9 sections and 28 questions. It opens from the toolbar (**Lab**), from the checkpoint 8 panel, from the plaque hotspot and from Investigation C.
19. New hotspots h_papillary and h_trabeculae (Beyond GCSE; shown on the Advanced pathway only).
20. Numeric question type (`renderQuestion`), with tolerance, unit, hint and worked solution.
21. Exam section **G. Treating cardiovascular disease** (Full), including a second original 6-mark question.
22. Licensed micrographs, with attribution, in the specimen inspector and the Lab.
23. A new badge, **Treatment Evaluator**.
24. Vocabulary: 17 GCSE treatment terms and 3 optional terms, with syllables, word parts and level tags.
25. Content regression tests (`tests/content.test.mjs`) and a browser test (`tests/e2e/v31.cjs`).

### KEEP
- All environments, navigation, the anatomy view, the scale system, the specimen inspector, pause biology, field tasks, investigations, the journal, the assessment engine, achievements, certificates, saving, report export, accessibility settings and graphics settings.

### REMOVE
- The inline `ext: true` flags (replaced by the CLASS map; `ext` is still derived for compatibility).
- "Heart failure / transplant / artificial valve branch" and "faulty-valve scenario" removed from *Suggested further improvements*, because they are now implemented.
- No learning content was removed.

## 3. Respiratory system (revised brief)
The pulmonary circulation, alveoli, lung capillary network and O₂/CO₂ diffusion are kept as they were, with accuracy checked. **Trachea, bronchi and ventilation (4.2.2.2, lungs) are intentionally allocated to the future Respiratory Expedition** in the Biology Expeditions series. No respiratory inspectors or environments were added. Complete coverage of 4.2.2.2 is expected across the series, not from this expedition alone.

## 4. Assessment audit summary
- All 112 questions (43 hotspot quick checks, 21 checkpoint, 20 exam and 28 Lab questions) were re-read for accuracy, command words, marks and AO.
- No GCSE-counted question needs an optional term in its correct answer; `npm test` enforces this.
- Unfamiliar scenarios alone are classed as AO2 (application). AO3 is used only where pupils analyse data, evaluate or judge (e.g. lab_e2, lab_r2, lab_k1–k3, lab_c4).
- Extended responses (e_f1, e_g6, lab_e2) use indicative content and level descriptors, and are **self-assessed**. There is no keyword auto-marking.
- Numeric answers are checked automatically against their worked solutions in `npm test`.

## 5. Partially covered statements
- **4.2.2.2 trachea, bronchi, ventilation:** allocated to the Respiratory Expedition (see §3).
- **4.2.2.3 AT 7 (observe and draw blood cells):** supported by real micrographs and drawing guidance. A virtual activity cannot replace practical microscope work.
- **4.2.2.6:** a supporting module only. Data are invented and labelled as such. The wider non-communicable disease content of 4.2.2.6 is out of scope.
- **Micrographs:** only one licensed source photograph (plus two crops of it) could be obtained in this build environment; other candidate images could not be downloaded because of rate limiting. It shows red blood cells, a lymphocyte and platelets. A phagocyte (neutrophil or monocyte) micrograph would improve the white-blood-cell identification task.

# AQA 8461 coverage matrix – Bloodstream Expedition V3.1

Each row gives the activity where a requirement is taught and the questions that assess it. Question ids are in `src/content/hotspots.js` (`<hotspot>_q`), `src/content/questions.js` (q…, e_…) and `src/content/treatments.js` (lab_…).

Expedition column: **E** Express · **C** Core · **F** Full. Express is a revision subset; Core and Full give complete coverage of the statements marked ✅.

| Spec ref (short) | Taught in | Assessed by | E | C | F | Status |
|---|---|---|---|---|---|---|
| 4.2.2.2a Heart structure, double circulation, chambers, wall thickness, separation, valves prevent backflow | Stops ra → aorta; h_double_circ, h_ra, h_rv, h_lv, h_lv_wall, h_septum, valve hotspots; ft_valve; ft_wall; Inv A | q3_1, q3_2, q4_2, q7_1, q7_2, e_b1, e_c1, e_f1, h_septum_q | ✔ | ✔ | ✔ | ✅ |
| 4.2.2.2b Aorta, vena cava, pulmonary artery, pulmonary vein, coronary arteries | h_aorta, h_vena_cava, h_pa, h_pv, h_coronary_opening, h_coronary | q4_1, q6_1, q8_3, e_a1, e_e1 | ✔ | ✔ | ✔ | ✅ |
| 4.2.2.2c Lungs: alveoli, capillary network, adaptations, gas exchange | Lung stop; h_alveolus, h_lung_cap, h_gas_exchange; magnified cross-section | q5_1, q5_2 | ✔ | ✔ | ✔ | ✅ |
| 4.2.2.2c Lungs: trachea, bronchi, ventilation | Anatomy view (visual only) | – | | | | ➜ Respiratory Expedition |
| 4.2.2.2d Pacemaker in right atrium; artificial pacemakers | h_pacemaker, ft_pacemaker | q2_1, e_a4 | ✔ | ✔ | ✔ | ✅ |
| 4.2.2.2e Arteries, veins, capillaries | h_artery_wall, h_vein_wall, h_vein_valve, h_sys_cap, h_cap_network, h_elastic; Inv B; cross-section | q1_2, q9_1, q9_2, e_a3, e_a5, e_d1–e_d3 | ✔ | ✔ | ✔ | ✅ |
| 4.2.2.2f Rate of blood flow calculations (MS 1a, 1c) | Lab → Blood-flow maths | lab_m1–lab_m6, q9_3, e_g5 (lab_m7 cardiac output: optional, Beyond GCSE) | | ✔ | ✔ | ✅ |
| 4.2.2.3a Blood is a tissue (plasma + cells) | h_plasma, h_rbc, h_wbc, h_platelet | q1_1, e_a2 | ✔ | ✔ | ✔ | ✅ |
| 4.2.2.3b Functions of plasma, RBC, WBC, platelets | As above; specimen inspector | q1_1, e_a2, lab_c3 | ✔ | ✔ | ✔ | ✅ |
| 4.2.2.3c Recognise cells in photographs/diagrams; adaptations (WS 3.5, AT 7) | Specimen inspector (3D models + 📷 micrographs); Lab → Blood under the microscope | lab_c1, lab_c2, lab_c5 | | ✔ | ✔ | ✅ |
| 4.2.2.3d Evaluate risks of blood products (WS 1.5) | Lab → blood products table | lab_c4 | | ✔ | ✔ | ✅ |
| 4.2.2.4a CHD: fatty material, reduced flow and oxygen to heart muscle | Coronary stop, h_plaque, h_heart_muscle, ft_coronary, Inv C, Lab → CHD | q8_1, e_e2, lab_chd1 | ✔ | ✔ | ✔ | ✅ |
| 4.2.2.4b Stents; statins slow fatty deposit | h_stent, h_statin, Inv C, Lab → CHD | q8_2, e_e3, e_g1, lab_chd2 | | ✔ | ✔ | ✅ |
| 4.2.2.4c Faulty valves; biological or mechanical replacements | Lab → Faulty valves, Replacement valves | q8_4, lab_v1, lab_v2, lab_r1, lab_r2, e_g2, e_g3 | | ✔ | ✔ | ✅ |
| 4.2.2.4d Heart failure: transplant (heart, or heart and lungs); artificial hearts | Lab → Heart transplants, Artificial hearts | lab_t1, lab_t2, lab_a1, lab_a2, e_g4 | | ✔ | ✔ | ✅ |
| 4.2.2.4e Evaluate drugs, mechanical devices, transplant (WS 1.3, 1.4) | Lab → Evaluate treatments | lab_e1, lab_e2 (6-mark), lab_r2, e_g6 (6-mark, Full) | | ✔ | ✔ | ✅ |
| 4.2.2.6 (supporting) Risk factors, correlation vs causation (MS 2c, 2g, 4a) | Lab → Supporting module | lab_k1–lab_k4 | | | ✔ | ✅ supporting |

Statements that Express does not include are covered by Core and Full; the Express description says so in the app.

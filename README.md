# Bloodstream Expedition – a GCSE Biology virtual field trip

A first-person 3D journey through the human circulatory system, aligned to
**AQA GCSE Biology (8461), Section 4.2 – Organisation** (the heart, blood vessels,
blood, coronary heart disease and gas exchange in the lungs).

Students shrink to cell size and follow the blood through the double circulation:

- **Start:** a vein in the leg (with valves and the muscle pump) → vena cava.
- **Pulmonary circuit:** vena cava → right atrium → right ventricle → pulmonary artery → lung capillaries and alveoli → pulmonary vein.
- **Systemic circuit:** left atrium → left ventricle → aorta → a coronary artery narrowed by plaque → body capillaries in muscle → back to the start.

The app is built with Three.js and WebGL using procedural geometry. It has no
server, no accounts and no API keys, and all progress is saved in the browser.

**Version 3.1** is an AQA curriculum compliance and quality-assurance release:
- every hotspot and question is classified (GCSE Core / Supporting context / Beyond GCSE);
- a GCSE Expedition / Advanced Exploration pathway choice;
- scientific corrections;
- a new **Cardiovascular Treatment Lab** (stents, statins, faulty and replacement valves, transplants, artificial hearts, treatment evaluation, real micrographs, blood products, blood-flow maths and a supporting risk-factor module);
- automated content tests.

See [docs/CURRICULUM_AUDIT.md](docs/CURRICULUM_AUDIT.md) for the audit and [docs/SPEC_COVERAGE.md](docs/SPEC_COVERAGE.md) for the coverage matrix.

**Version 2** adds an external anatomical view, scene-based field tasks, Express/Core/Full expedition lengths, a rebuilt red blood cell, softer lighting and many anatomical and scientific refinements. See [CHANGELOG.md](CHANGELOG.md).

---

## 1. Running it

The repository already contains the built bundle (`dist/app.js`), so nothing
needs installing to *use* it.

| Way | How |
|---|---|
| **Double-click** | Open `index.html` in Chrome, Edge, Firefox or Safari. Works offline from a USB stick or a network drive. |
| **Local server (Node)** | `npm run serve` → open http://localhost:8080 (no dependencies needed for this step). |
| **Local server (Python)** | `python -m http.server 8080` in this folder → open http://localhost:8080 |

Add `?quality=low` or `?quality=high` to the address to force a graphics level,
for example `index.html?quality=low` on old laptops. Otherwise the level is
picked automatically, and you can change it in **Settings**.

### Editing the source

```bash
npm install
```

```bash
npm run build
```

`npm run build` bundles `src/` into `dist/app.js` (esbuild, about 0.2 s).
`npm run watch` rebuilds automatically while you edit. After any change to
`src/`, rebuild and commit `dist/` too.

## 2. Deploying to GitHub Pages

1. Create a new GitHub repository and push this folder to it, **including `dist/`**. `node_modules/` is ignored.
2. On GitHub, go to **Settings → Pages**.
3. Under *Build and deployment* choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After about a minute the site is live at `https://<username>.github.io/<repository>/`.

All paths are relative, so it also works from any sub-folder of a school VLE or
web server.

---

## 3. Project structure

```
index.html            page shell, HUD, loading screen, error screen
css/style.css         UI theme, accessibility modes (large text, dyslexia-friendly, reduced motion), print styles
dist/app.js           built bundle (generated – do not edit)
scripts/serve.mjs     tiny zero-dependency static server
src/main.js           boot: WebGL checks, quality selection, render loop, error handling
src/app.js            application controller: modes, panels, info cards, settings, keyboard
src/core/             heart cycle, audio (Web Audio + speech), saved state, progress & badges
src/world/            3D world: centreline path, vessel/chamber tubes, wall shader, valves,
                      blood cells (instanced flow), gas-exchange particles, lungs, muscle, plaque
src/nav/navigator.js  guided flights, free movement, collision, valve back-flow blocking
src/content/          stops & checkpoints, 43 hotspots, vocabulary, challenges, exam questions,
                      field tasks, expedition lengths, journal literacy help,
                      curriculum.js (levels, spec refs, pathways), treatments.js (Lab content)
src/ui/               hotspot layer, minimap, quiz engine, field journal, investigations,
                      anatomical (external) view, field tasks, viewing scale + pause +
                      specimen inspector (scale.js), magnified cross-sections (crosssection.js),
                      3D mini-viewer, report/certificate, modal helpers,
                      treatmentlab.js (Cardiovascular Treatment Lab), micrographs.js
assets/micrographs/   licensed blood micrographs (see docs/ATTRIBUTIONS.md)
tests/                content.test.mjs (npm test) and e2e/v31.cjs (browser test)
docs/                 curriculum audit, AQA coverage matrix, attributions
```

The whole circulation is one closed 3D path (a centripetal Catmull–Rom curve
through 50 control points). Each control point carries a radius, a region, a
heartbeat weighting, a flow speed and a valve flag. The vessel walls, cell flow,
collision, minimap position and location label all come from this single path,
so they always agree. The coronary artery is a separate branch that leaves the
aortic root.

## 4. Implemented features

**Navigation**
- **Expedition length:** Express (15–20 min, 9 stops), Core (35–45 min, all 12 stops) or Full (everything, including investigations and all exam practice). Choose in the intro or Settings.
- **Anatomical view (V):** an external, rotatable and zoomable schematic model of the heart, lungs and circulation. It has:
  - a "You are here" marker, and the structure you are in glows;
  - cutaway, a transparent-heart option, leader-line labels and flow arrows;
  - a Both / Pulmonary / Systemic circuit selector.
- **Viewing scale (lower left):** **Organ** level (chambers and large vessels: cells drawn small and fewer), **Tissue** level (vein and coronary artery) and **Cellular** level (capillaries). It changes automatically with the region and announces each change; pupils can also fix a level. A note there says cells are always drawn enlarged.
- **Pause biology (B):** freezes the heartbeat, valves, blood cells and particles while pupils keep moving and looking.
- **Specimen inspector:** rotate and inspect a red blood cell, a white blood cell (with nucleus) and a platelet, with labels and key facts. A "Compare sizes" tab shows all three at true relative size. A **📷 Real micrographs** tab shows genuine, attributed light micrographs, and the 3D cells are labelled as simulated models.
- **Magnified cross-sections:** from the particle legend in the lungs and body capillaries. Two animated diagrams:
  - alveolus air | alveolar wall | capillary wall | plasma | red blood cell;
  - capillary | capillary wall | tissue fluid | muscle cell.

  Each shows the correct directions of O₂, CO₂ and glucose, with an "illustrative" note.
- **Guided trip:** 12 stops grouped into 9 checkpoints. Cinematic flights follow the direction of blood flow, with Previous/Next, Skip and free look at every stop.
- **Free explore:**
  - movement with WASD/arrow keys and mouse look (pointer lock);
  - adjustable speed and sprint (Shift), up/down (R/F or Space/C);
  - collision with vessel walls;
  - valves block backwards travel, with an explanation of why;
  - the plaque blocks the narrowed coronary artery;
  - "Reset position" and travel to any unlocked stop from the panel or minimap.
- **Escape** releases the mouse. There is a **no-mouse-lock option** (drag to look, or IJKL keys) and a **reduced-motion** option (fades replace flights, gentler heartbeat, no camera bob).

**Environments**
- A leg vein with two-cusp valves and a muscle pump, the vena cava, both atria, both ventricles, the pulmonary artery, lung capillaries wrapped around alveoli, the pulmonary vein, the aorta and its arch, a coronary artery with an eccentric fatty plaque (and an optional stent), and capillaries running between striated muscle fibres.
- Organic shapes: noise-displaced, pulsing walls with an endothelium texture. The heartbeat drives the atria, then the ventricles, then the arteries, using a shared shader.
- Animated tricuspid, pulmonary, bicuspid (mitral) and aortic valves. AV and semilunar valves open and close in the correct phases.
- **Heart chambers:**
  - irregular chamber walls in muscle colour, with fine fibre streaks rather than vessel lining;
  - ventricles lined with trabeculae carneae (ridges and bridges, smooth on the septal side);
  - auricle pouches with pectinate ridges in the atria;
  - papillary muscles with chordae tendineae on the AV valves only (none on the semilunar valves), contracting with the ventricles.
- **Wall windows:** a round window is cut through the free wall of each ventricle. The left window is about three times deeper than the right, and both end at the yellow fatty outer surface. The wall-probe field task uses these windows.
- Blood cells:
  - biconcave red blood cells, white blood cells and platelets as instanced flow;
  - cells slow near the wall and pass in single file through capillaries;
  - colour changes gradually from **dark red (deoxygenated)** to **bright red (oxygenated)**.
- Illustrative O₂ (cyan) and CO₂ (amber) particles show diffusion in the lungs, tissues and heart muscle. The heart-muscle supply falls as the coronary artery narrows.
- Blue appears only in schematic overlays such as the minimap, and the legend explains that it is a colour code. On-screen notes say what is drawn to scale and what is illustrative.

**Curriculum levels and pathways (v3.1)**
- Every hotspot and every question carries a level tag:
  - **GCSE Core:** required for Foundation and Higher Tier;
  - **Supporting context:** helpful background, not to be memorised, e.g. valve names;
  - **Beyond GCSE:** optional, e.g. chordae tendineae, papillary muscles, trabeculae, stenosis.

  AQA marks nothing in 4.2.2.2–4.2.2.4 as Higher Tier only, so there is no Higher Tier content.
- **Pathway** (intro or Settings):
  - **GCSE Expedition** hides Beyond-GCSE hotspots;
  - **Advanced Exploration** shows them.

  Beyond-GCSE items never count towards progress, badges or the certificate, so exploring them can never lower a score.

**Cardiovascular Treatment Lab (v3.1)** – open it with the **Lab** button, from the checkpoint 8 panel, the plaque hotspot or Investigation C. It has nine sections: coronary heart disease (stents and statins), faulty valves (an animated normal / cannot open / cannot close valve), replacement valves (rotatable mechanical and biological models), heart transplants, artificial hearts, treatment evaluation (fictional patient, original 6-mark question), blood under the microscope and blood products (real micrographs), blood-flow maths (numeric questions with worked solutions) and a supporting risk-factor module (invented data, correlation vs causation). All patients are fictional; this is not medical advice.

**Learning content**
- 43 hotspots (40 GCSE + 3 optional). Each has an explanation, a structure → function link, key vocabulary (with glossary tooltips and word parts), a common misconception, **Listen** (text-to-speech), a quick-check question and level tags.
- Checkpoint challenges with feedback: multiple choice, matching, sequencing and short-answer questions with mark-scheme self-check. Each is tagged AO1/AO2/AO3.
- **Field journal** (8 tabs), with written work autosaved to localStorage:
  - observations and predictions with the evidence found;
  - labelled heart and circulation diagrams that fill in as you explore;
  - a vocabulary glossary and a task list;
  - your written responses and exam practice;
  - a summary.
- **Printable / downloadable report:** a self-contained HTML file that can be printed to PDF.
- **Investigations:**
  - **A:** ventricle wall thickness, measured with callipers in a 3D cross-section;
  - **B:** artery vs vein vs capillary cross-sections, with a comparison table and data questions;
  - **C:** coronary narrowing slider, rest vs exercise, qualitative flow/O₂ supply against demand, a stent vs statins comparison, and a clear "simplified model" disclaimer.
- **Exam practice** in seven sections (AO1–AO3), including **G. Treating cardiovascular disease**. It includes a heart diagram identification question, a blood-pressure graph data question, 2–3 mark explanations and a **6-mark extended response**. Extended answers are self-assessed with a level descriptor and indicative content; they are not keyword-marked.

**Motivation and UI**
- **Field tasks:** six tasks completed by acting in the 3D scene (valve timing, locating the pacemaker, probing wall thickness, facing downstream, observing a capillary, changing a coronary plaque), each with a follow-up question.
- **Progress:** a weighted percentage of what the chosen expedition includes. The weights are visits 12, GCSE hotspots 25, field tasks 10, challenges 23, investigations 15, exam 15 and Lab sections 15, re-normalised when a mode leaves a part out. Beyond-GCSE items are never counted.
- Checkpoint status ticks and a discovery count.
- Seven badges (Heart Explorer, Blood Vessel Specialist, Gas Exchange Expert, Cardiovascular Investigator, Keen Observer, Treatment Evaluator, Circulatory System Master) and a printable **certificate**.
- The HUD has a collapsible panel, a minimap you can click to travel, the current location with circuit and blood-state chips, an audio toggle (heartbeat and ambient sound), fullscreen, help and settings.
- **Settings:** quality, mouse sensitivity, speed, volume, large text, a dyslexia-friendly mode (Verdana-style font, spacing, cream panels), reduced motion, invert Y, auto-narration and reset progress.
- **Keyboard:** **E** examines the targeted hotspot, **V** opens the anatomical view, **B** pauses or resumes the biology, **H** opens help, **M** toggles the map, **G** switches guided/free and **N/P** go to the next/previous stop.
- **Robustness:**
  - a loading screen with progress;
  - clear messages for missing WebGL, build failure and a lost graphics context;
  - automatic low quality on software renderers, and an FPS watchdog that suggests low quality;
  - a fallback when localStorage is unavailable.

## 5. Known limitations

- The anatomy is **stylised and not to scale**. Even at organ level the cells are far larger than real ones. The route visits one representative capillary bed and one coronary branch.
- **Heart chambers** are still built around one tube-shaped path. Chamber outlines are irregular, but they are not real chamber shapes. Trabeculae, pectinate ridges and papillary muscles are procedural approximations: not their real number, arrangement or attachment points. The chords join the leaflet edges to the nearest papillary tip. The right atrium's auricle pouch and its pectinate ridges are subtle from the guided stop viewpoint; look to the side in free look to see them.
- The viewing scale is set from the camera's region, not per cell. Cells change size smoothly as you move between regions, and the cell count drops at organ level. No level is to scale.
- Cells in large vessels move in fixed "lanes" spawned apart, so they rarely pass through each other. They are not collision-tested against each other or against valves and the plaque.
- The lung capillary net is a decorative mesh of short vessels on each alveolus and is not navigable. The alveolar–capillary barrier is shown in detail only in the magnified cross-section. Tissue fluid in the body capillary bed is shown by a tinted space and a legend note; it is drawn as a layer only in the cross-section.
- The cross-sections are labelled diagrams, not to scale. Particles show net diffusion directions only.
- The anatomical view's heart is still a schematic assembled from simple shells: lobed lungs, trachea and bronchi, but no pericardium, no realistic surface vessels and no separate pulmonary veins per lobe. No licensed GLB/GLTF anatomy model was used, because no verified licensed source was available. Everything is generated in code.
- Free mode follows the vessel network. You cannot leave the lumen or enter side branches, apart from the coronary artery.
- Inside the immersive view the chambers are visited in sequence along one path; the septum is shown as a bulge into the right ventricle and its curve is subtle on screen. The anatomical view shows the septum and wall thicknesses clearly in cutaway.
- The anatomical view is a schematic: chamber shapes, vessel routes and the lungs and body beds are simplified and not to scale. It is a separate model from the immersive scene.
- Side branches (aortic arch branches, tributaries) are short stubs with real openings; you cannot travel into them.
- Field-task and Investigation A wall readings use typical adult values (RV 3–5 mm, LV 8–12 mm); they are not measured from the model. Field-task timing checks use frame time, so on very slow devices the hold timers run slower than real time.
- Blood cells can still overlap the plaque and valve leaflets slightly at times. Cells are thinned near structures but not collision-tested against them. Valves are simplified: three cusps for the semilunar valves and an approximated leaflet count for the AV valves.
- Investigation C is a qualitative, illustrative teaching model. It is not clinically validated, and it does not use Poiseuille flow or any real physiological data. None of the investigations is an AQA required practical.
- **Lab (v3.1):**
  - The valve models, the artificial-heart pump and the valve "blood moved forwards" meter are simplified illustrations, not engineering or clinical models.
  - Narrowing, risk-factor and flow datasets are invented and labelled as such.
  - Treatment information is general and simplified for GCSE, not medical advice.
- **Micrographs:** only one licensed source photograph (shown whole and as two enlarged crops) was included. Other candidate images could not be downloaded in the build environment. It shows red blood cells, a lymphocyte and platelets, but no phagocyte.
- **Respiratory content:** trachea, bronchi and ventilation are intentionally left to the planned Respiratory Expedition (see docs/CURRICULUM_AUDIT.md §3).
- **Translation:** curriculum content lives in data modules (`src/content/`), but interface text in `src/ui/` and `src/app.js` has not yet been extracted into a string table.
- Text-to-speech voices depend on the browser and operating system, and some school builds have no voices. Audio starts only after the first click, which is a browser policy.
- Very old integrated GPUs may still run slowly on the Low setting. Pointer lock is unavailable in some embedded or VLE iframes; use the "no mouse lock" option there.
- Progress is stored per browser and per device. Clearing site data, or using a private window, removes it. Use the journal's download feature to keep a copy.
- Running from `file://` works in all major browsers. Some locked-down school machines block downloads from local files; use the Print option instead.

## 5a. Testing checklist

Run `npm test` for the content checks, and `node tests/e2e/v31.cjs low` (or `high`) for the browser test; it needs Playwright and writes screenshots to `tests/e2e/shots/`. Automated checks were run in headless Chromium (software WebGL, SwiftShader) with Playwright. No real-device or classroom testing has been done. "Automated" items were exercised by scripts; "Manual" items need a person on real hardware.

| Area | Check | How |
|---|---|---|
| Boot | Loads with no console errors at Low and High quality | Automated |
| Camera / guided | Next/Previous, flights, skip, arrival at each of the 12 stops | Automated |
| Collision | Free-mode movement stays inside the lumen; pushing into a wall is stopped; travelling against a valve is blocked | Automated |
| Hotspots | Labels do not overlap each other or panels; New/Seen states; card opens; question answers | Automated (screenshots reviewed) |
| Field tasks | All six scene steps complete when the condition is met and not before (valve part-way state rejected) | Automated |
| Checkpoint challenges / exam | Questions render and mark | Automated (v1 test re-run) |
| Journal | All tabs open; sentence starters insert text; syllable toggle; report downloads as HTML | Automated |
| Anatomical view | Opens with V and button; marker location text for several stops; cutaway, labels, whole-circulation, transparent-heart and circuit toggles; leader lines; return resumes the immersive view | Automated (screenshots reviewed) |
| v3: scale levels | Organ/Tissue/Cell change with region; manual override and Auto | Automated (screenshots reviewed) |
| v3: pause biology | B and button freeze cells and the heart clock; resume restarts them; capillary field task does not count while paused | Automated (pause/resume); field-task pause check by code review |
| v3: specimen inspector and cross-sections | Open, tabs switch, close with Esc; size comparison | Automated (screenshots reviewed) |
| v3: single file | No overlapping red blood cells in lung and body capillaries (0 overlaps in the test run) | Automated |
| v3: performance | Relative frame rate vs v2 in software rendering (same within noise after optimisation) | Automated (relative only – not real hardware) |
| Expedition modes | Express route order, hotspot filter, Settings switch to Full, certificate checklist | Automated |
| Reduced motion | Guided travel uses fades instead of flights | Automated |
| Fullscreen | Toggle on and off | Automated (headless) |
| Quality settings | `?quality=low/high` honoured; changing quality in Settings after reload | Partly automated – reload path manual |
| v3.1: content rules | `npm test`: levels, AOs, no optional terms in GCSE correct answers, pressure/resistance wording, statin wording, numeric answers vs worked solutions, unique ids, 4.2.2.4 coverage | Automated |
| v3.1: pathways and progress | GCSE pathway hides Beyond-GCSE hotspots; Advanced shows them; discovering them does not change the percentage; V3 save loads | Automated (`tests/e2e/v31.cjs`) |
| v3.1: Lab | All 9 sections render with questions; numeric marking (wrong then right); 6-mark shows levels and is not auto-marked; micrographs load with alt text and attribution; link from checkpoint 8 | Automated (screenshots reviewed) |
| v3.1: low and high quality | The v3.1 browser test passes at `?quality=low` and `?quality=high` | Automated (software rendering only) |
| Real GPUs / frame rate | Smooth on school laptops and Chromebooks | **Manual** |
| Pointer lock, touch, screen readers, text-to-speech voices | | **Manual** |
| Print to PDF | Report and certificate print layout | **Manual** |

## 6. Scientific accuracy notes

- **Many veins (for example in the legs) have valves**; the valve demonstration is in a leg vein, not the vena cava. Capillary walls are a single layer of thin endothelial cells. The pacemaker is in the right atrium wall. The left ventricle's thicker wall produces higher pressure to overcome the greater resistance of the systemic circulation.
- **Arteries carry blood away from the heart and veins carry blood towards it**, whatever its oxygen content. This is stated explicitly at the pulmonary artery and pulmonary vein, and it is the target of several misconception prompts.
- Blood is never shown as blue. Deoxygenated blood is dark red and oxygenated blood is bright red. Blue is used only as a labelled schematic code.
- The **double circulation**, the order of chambers and valves, the thicker left ventricle wall (higher pressure for the systemic circuit), the semilunar and venous valves preventing backflow, the pacemaker cells in the right atrium, and the coronary arteries branching from the aorta to supply the heart muscle all follow the AQA 8461 specification.
- The coronary circulation is presented as **part of the systemic circulation**.
- **Capillaries** are shown with walls one cell thick, with red blood cells passing in single file. Diffusion runs down concentration gradients: O₂ moves from the alveoli to the blood and from the blood to tissues, and CO₂ moves the other way. Alveolar adaptations shown are a large surface area, a thin wall, a good blood supply and ventilation.
- **Coronary heart disease:** fatty material builds up in the artery wall, narrowing the lumen and reducing blood flow and oxygen to the heart muscle. Stents and statins are compared, with benefits and drawbacks, as the specification requires.
- Terms beyond GCSE (for example *chordae tendineae*, *papillary muscle*, *trabeculae*, *stenosis*) are tagged **Beyond GCSE**. Valve names are **Supporting context**: AQA states that knowledge of the names of the heart valves is not required, so no GCSE question needs them.
- **Wall thickness** reflects the pressure each chamber must generate: the left ventricle overcomes the higher resistance of the systemic circulation. Blood pressure falls along the circulation because of resistance, not distance.
- **Valves are passive.** They open when the pressure behind is higher and close when the pressure in front is higher.
- **Treatments:**
  - statins slow the rate of fatty material deposit and do not quickly remove plaque;
  - mechanical valves are durable but usually need lifelong anticoagulants;
  - biological valves usually avoid that, but may wear out;
  - transplants need lifelong immunosuppressants, which raise infection risk;
  - artificial hearts are usually temporary (a bridge to transplant or rest), with clot, infection and mechanical risks.

  No option is presented as best for everyone.
- **White blood cells** are of several types with different roles; the app does not imply that every white blood cell does everything.
- Particles and colours are illustrative. On-screen notes say that molecules are invisible in reality and that cell sizes are exaggerated.

## 7. Suggested further improvements

- **Teacher dashboard:** a class code and export or import of journal JSON, so teachers can collect work without a server; LTI or Google Classroom hand-in.
- **Data:** an optional clinical-style blood-pressure and velocity graph that updates live along the route (aorta → arteries → capillaries → veins).
- **Exercise mode:** heart rate, stroke volume and cardiac output change visibly in the scene, linking to 4.2 and to respiration in 4.4.
- **Blood composition lab:** a centrifuge activity separating plasma, white blood cells/platelets and red blood cells, with plasma transport of urea, glucose, CO₂ and hormones.
- **Respiratory Expedition** (a separate expedition in the series): the trachea, bronchi and ventilation, and an animated breathing cycle.
- More licensed micrographs, especially a neutrophil or monocyte, for phagocyte identification.
- Extract interface text into a string table for translation.
- **Accessibility:** full screen-reader narration of each scene, switch-access navigation and a high-contrast schematic mode.
- **Translations** (for example Welsh) and a recorded human voice-over to replace TTS.
- **Performance:** level-of-detail meshes, GPU-driven cell animation and a WebGPU path.
- **Assessment analytics:** a per-question AO breakdown in the report, and adaptive follow-up questions on weak areas.

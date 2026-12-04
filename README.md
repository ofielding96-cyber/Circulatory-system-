# Bloodstream Expedition – a GCSE Biology virtual field trip

A first-person 3D journey through the human circulatory system, aligned to
**AQA GCSE Biology (8461), Section 4.2 – Organisation** (the heart, blood vessels,
blood, coronary heart disease and gas exchange in the lungs).

Students shrink to cell size and follow the blood through the double circulation:

- **Pulmonary circuit:** vena cava → right atrium → right ventricle → pulmonary artery → lung capillaries and alveoli → pulmonary vein.
- **Systemic circuit:** left atrium → left ventricle → aorta → a coronary artery narrowed by plaque → body capillaries in muscle → back to the start.

The app is built with Three.js and WebGL using procedural geometry. It has no
server, no accounts and no API keys, and all progress is saved in the browser.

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
src/content/          stops & checkpoints, 40 hotspots, vocabulary, challenges, exam questions
src/ui/               hotspot layer, minimap, quiz engine, field journal, investigations,
                      3D mini-viewer, report/certificate, modal helpers
```

The whole circulation is one closed 3D path (a centripetal Catmull–Rom curve
through 50 control points). Each control point carries a radius, a region, a
heartbeat weighting, a flow speed and a valve flag. The vessel walls, cell flow,
collision, minimap position and location label all come from this single path,
so they always agree. The coronary artery is a separate branch that leaves the
aortic root.

## 4. Implemented features

**Navigation**
- **Guided trip:** 11 stops grouped into 9 checkpoints. Cinematic flights follow the direction of blood flow, with Previous/Next, Skip and free look at every stop.
- **Free explore:**
  - movement with WASD/arrow keys and mouse look (pointer lock);
  - adjustable speed and sprint (Shift), up/down (R/F or Space/C);
  - collision with vessel walls;
  - valves block backwards travel, with an explanation of why;
  - the plaque blocks the narrowed coronary artery;
  - "Reset position" and travel to any unlocked stop from the panel or minimap.
- **Escape** releases the mouse. There is a **no-mouse-lock option** (drag to look, or IJKL keys) and a **reduced-motion** option (fades replace flights, gentler heartbeat, no camera bob).

**Environments**
- Vena cava with a venous valve, both atria, both ventricles, the pulmonary artery, lung capillaries wrapped around alveoli, the pulmonary vein, the aorta and its arch, a coronary artery with an eccentric fatty plaque (and an optional stent), and capillaries running between striated muscle fibres.
- Organic shapes: noise-displaced, pulsing walls with an endothelium texture. The heartbeat drives the atria, then the ventricles, then the arteries, using a shared shader.
- Animated tricuspid, pulmonary, bicuspid (mitral) and aortic valves, with tendinous cords and papillary muscles. AV and semilunar valves open and close in the correct phases.
- The left ventricle wall is visibly thicker than the right.
- Blood cells:
  - biconcave red blood cells, white blood cells and platelets as instanced flow;
  - cells slow near the wall and pass in single file through capillaries;
  - colour changes gradually from **dark red (deoxygenated)** to **bright red (oxygenated)**.
- Illustrative O₂ (cyan) and CO₂ (amber) particles show diffusion in the lungs, tissues and heart muscle. The heart-muscle supply falls as the coronary artery narrows.
- Blue appears only in schematic overlays such as the minimap, and the legend explains that it is a colour code. On-screen notes say what is drawn to scale and what is illustrative.

**Learning content**
- 40 hotspots. Each has an explanation, a structure → function link, key vocabulary (with glossary tooltips), a common misconception, **Listen** (text-to-speech) and a quick-check question. Content beyond GCSE is tagged "Beyond GCSE".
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
- **Exam practice** in six sections (AO1–AO3). It includes a heart diagram identification question, a blood-pressure graph data question, 2–3 mark explanations and a **6-mark extended response**. Extended answers are self-assessed with a level descriptor and indicative content; they are not keyword-marked.

**Motivation and UI**
- **Progress:** a weighted percentage made up of visits 15%, hotspots 30%, challenges 25%, investigations 15% and exam 15%.
- Checkpoint status ticks and a discovery count.
- Six badges (Heart Explorer, Blood Vessel Specialist, Gas Exchange Expert, Cardiovascular Investigator, Keen Observer, Circulatory System Master) and a printable **certificate**.
- The HUD has a collapsible panel, a minimap you can click to travel, the current location with circuit and blood-state chips, an audio toggle (heartbeat and ambient sound), fullscreen, help and settings.
- **Settings:** quality, mouse sensitivity, speed, volume, large text, a dyslexia-friendly mode (Verdana-style font, spacing, cream panels), reduced motion, invert Y, auto-narration and reset progress.
- **Keyboard:** **E** examines the targeted hotspot, **H** opens help, **M** toggles the map, **G** switches guided/free and **N/P** go to the next/previous stop.
- **Robustness:**
  - a loading screen with progress;
  - clear messages for missing WebGL, build failure and a lost graphics context;
  - automatic low quality on software renderers, and an FPS watchdog that suggests low quality;
  - a fallback when localStorage is unavailable.

## 5. Known limitations

- The anatomy is **stylised and not to scale**. Cells are hugely enlarged, the chambers are simplified tubes, and the route visits one representative capillary bed and one coronary branch.
- Free mode follows the vessel network. You cannot leave the lumen or explore side branches, apart from the coronary artery.
- The heart model has one chamber per side in sequence; the septum is suggested rather than modelled as a shared wall. Valves are simplified: three cusps for the semilunar valves and an approximated leaflet count for the AV valves.
- Investigation C is a qualitative teaching model. It does not use Poiseuille flow or any real physiological data.
- Text-to-speech voices depend on the browser and operating system, and some school builds have no voices. Audio starts only after the first click, which is a browser policy.
- Very old integrated GPUs may still run slowly on the Low setting. Pointer lock is unavailable in some embedded or VLE iframes; use the "no mouse lock" option there.
- Progress is stored per browser and per device. Clearing site data, or using a private window, removes it. Use the journal's download feature to keep a copy.
- Running from `file://` works in all major browsers. Some locked-down school machines block downloads from local files; use the Print option instead.

## 6. Scientific accuracy notes

- **Arteries carry blood away from the heart and veins carry blood towards it**, whatever its oxygen content. This is stated explicitly at the pulmonary artery and pulmonary vein, and it is the target of several misconception prompts.
- Blood is never shown as blue. Deoxygenated blood is dark red and oxygenated blood is bright red. Blue is used only as a labelled schematic code.
- The **double circulation**, the order of chambers and valves, the thicker left ventricle wall (higher pressure for the systemic circuit), the semilunar and venous valves preventing backflow, the pacemaker cells in the right atrium, and the coronary arteries branching from the aorta to supply the heart muscle all follow the AQA 8461 specification.
- The coronary circulation is presented as **part of the systemic circulation**.
- **Capillaries** are shown with walls one cell thick, with red blood cells passing in single file. Diffusion runs down concentration gradients: O₂ moves from the alveoli to the blood and from the blood to tissues, and CO₂ moves the other way. Alveolar adaptations shown are a large surface area, a thin wall, a good blood supply and ventilation.
- **Coronary heart disease:** fatty material builds up in the artery wall, narrowing the lumen and reducing blood flow and oxygen to the heart muscle. Stents and statins are compared, with benefits and drawbacks, as the specification requires.
- Terms beyond GCSE (for example *chordae tendineae*, *papillary muscle*, *endothelium*) are tagged **Beyond GCSE** so students know they are enrichment, not required learning.
- Particles and colours are illustrative. On-screen notes say that molecules are invisible in reality and that cell sizes are exaggerated.

## 7. Suggested improvements for version 2

- **Teacher dashboard:** a class code and export or import of journal JSON, so teachers can collect work without a server; LTI or Google Classroom hand-in.
- **Data:** an optional clinical-style blood-pressure and velocity graph that updates live along the route (aorta → arteries → capillaries → veins).
- **Exercise mode:** heart rate, stroke volume and cardiac output change visibly in the scene, linking to 4.2 and to respiration in 4.4.
- A **heart-failure and transplant / artificial valve** branch, and a faulty-valve scenario with visible backflow (also in the AQA spec).
- **Blood composition lab:** a centrifuge activity separating plasma, white blood cells/platelets and red blood cells, with plasma transport of urea, glucose, CO₂ and hormones.
- **Lungs extension:** the trachea, bronchi and ventilation, and an animated breathing cycle.
- **Accessibility:** full screen-reader narration of each scene, switch-access navigation and a high-contrast schematic mode.
- **Translations** (for example Welsh) and a recorded human voice-over to replace TTS.
- **Performance:** level-of-detail meshes, GPU-driven cell animation and a WebGPU path.
- **Assessment analytics:** a per-question AO breakdown in the report, and adaptive follow-up questions on weak areas.

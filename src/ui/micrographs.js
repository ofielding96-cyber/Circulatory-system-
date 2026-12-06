import { h } from './dom.js';

// Genuine light micrographs of stained human blood. Licensed images only, with
// attribution. The crops are derivatives of the same original and are shared
// under the same licence (CC BY-SA 4.0 requires this).
const SRC = {
  title: 'Blood-lymphocyte1.jpg – “Erythrocytes with a lymphocyte (Wright’s stain blood smear)”',
  artist: 'Echinaceapallida', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  page: 'https://commons.wikimedia.org/wiki/File:Blood-lymphocyte1.jpg'
};

export const MICROGRAPHS = {
  smear: { file: 'assets/micrographs/blood-smear-lymphocyte.jpg', alt: 'Light micrograph of a stained human blood smear: many pale pink round cells with no nucleus, one larger cell with a large purple nucleus, and a few tiny purple fragments.', caption: 'Stained human blood smear (light microscope).', changes: 'resized' },
  wbc: { file: 'assets/micrographs/crop-wbc.jpg', alt: 'Close-up micrograph: one larger cell with a large, purple-stained nucleus filling most of the cell, surrounded by pale pink cells without nuclei.', caption: 'Close-up of the same smear.', changes: 'cropped and enlarged' },
  plt: { file: 'assets/micrographs/crop-platelets.jpg', alt: 'Close-up micrograph: pale pink discs with small, irregular purple-stained fragments between them.', caption: 'Close-up of the same smear, magnified further.', changes: 'cropped and enlarged' }
};

export function attribution(m) {
  return h('p', { class: 'attrib small' }, 'Photo: ', h('a', { href: SRC.page, target: '_blank', rel: 'noopener' }, SRC.title), ` by ${SRC.artist}, `,
    h('a', { href: SRC.licenseUrl, target: '_blank', rel: 'noopener' }, SRC.license), m && m.changes ? ` (${m.changes}).` : '.');
}

/** <figure> for one micrograph, clearly labelled as a genuine photograph */
export function micrographFigure(key, { showKey = false, brief = false } = {}) {
  const m = MICROGRAPHS[key];
  const fig = h('figure', { class: 'micro-fig' },
    h('span', { class: 'real-badge' }, '📷 Real micrograph'),
    h('img', { src: m.file, alt: m.alt, loading: 'lazy', onerror: (e) => { e.target.replaceWith(h('p', { class: 'small muted' }, 'This photograph could not be loaded. ' + m.alt)); } }),
    h('figcaption', {}, m.caption, brief ? '' : ' A stain makes the cells visible: without it, blood cells look mostly colourless or pale under the microscope.'),
    brief ? h('p', { class: 'attrib small' }, `${SRC.artist}, ${SRC.license} (${m.changes})`) : attribution(m));
  if (showKey) fig.append(h('p', { class: 'small' }, h('strong', {}, 'Key: '), 'pale pink discs with no nucleus = red blood cells · larger cell with a purple nucleus = white blood cell (here a lymphocyte) · tiny purple fragments = platelets · the clear background = where the plasma was.'));
  return fig;
}

/** gallery used by the specimen inspector and the Lab */
export function micrographGallery() {
  return h('div', { class: 'micro-gallery' },
    h('div', { class: 'callout' }, h('strong', {}, 'Real or simulated? '), 'Images marked 📷 are genuine photographs taken through a light microscope. Everything else in the expedition – including the rotating cells in the specimen inspector – is a simulated 3D model, drawn to show shape clearly.'),
    h('div', { class: 'grid3' }, ['smear', 'wbc', 'plt'].map(k => micrographFigure(k, { brief: true }))),
    h('p', { class: 'small' }, 'A stain makes the cells visible: without it, blood cells look mostly colourless or pale under the microscope.'),
    attribution({ changes: 'resized; two crops enlarged' }),
    h('p', { class: 'small muted' }, 'Required practical link (AT 7): in class you may observe and draw blood cells from prepared slides. Draw clear outlines, with no shading, and add a scale or magnification.'));
}

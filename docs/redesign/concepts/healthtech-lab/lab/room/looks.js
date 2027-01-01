// looks.js: how the people of HealthTech Lab look, as block people (place/folk.js). AGREEMENT.md gives the names; DIRECTION.md, section 3, the looks.
// The parts of a look that are here are only boxes and colours. Chairs, headphones that are taken off and tools in a hand are separate live things.
const INK = '#2b2f38';
const CLOUD = '#f4f1ea';

/** Round glasses drawn as blocks: two frames and a bridge. */
const glasses = (colour) => [-1, 1].flatMap((s) => [
  ['head', s * 0.083, 0.272, 0.176, 0.11, 0.014, 0.014, colour], ['head', s * 0.083, 0.178, 0.176, 0.11, 0.014, 0.014, colour],
  ['head', s * 0.083 - 0.052, 0.225, 0.176, 0.014, 0.108, 0.014, colour], ['head', s * 0.083 + 0.052, 0.225, 0.176, 0.014, 0.108, 0.014, colour],
  ['head', s * 0.186, 0.24, 0.09, 0.012, 0.016, 0.18, colour],
]).concat([['head', 0, 0.235, 0.178, 0.05, 0.014, 0.014, colour]]);

/** An apron: the bib, the skirt over the hips, a pocket and two straps. */
const apron = (colour, deep) => [
  ['top', 0, 0.3, 0.15, 0.36, 0.5, 0.018, colour], ['top', 0, 0.02, 0.15, 0.42, 0.16, 0.02, colour],
  ['top', 0, 0.16, 0.163, 0.24, 0.13, 0.014, deep],
  ['top', -0.13, 0.585, 0.02, 0.045, 0.09, 0.3, colour], ['top', 0.13, 0.585, 0.02, 0.045, 0.09, 0.3, colour],
];

export const LOOKS = {
  nia: {
    name: 'Nia', skin: '#7c4d33', hair: '#1d1613', top: '#1f8f8a', cuff: '#176e6a', legs: '#33415c', boots: '#5a3b2a', lip: '#6b2f2a', wide: 0.95, tall: 0.93, style: 'crop',
    extra: [...apron('#7a3b69', '#652f57'),
      // the pencil behind her ear, and the tape measure on her pocket
      ['head', 0.196, 0.29, 0.0, 0.016, 0.016, 0.2, '#e2604c'], ['head', 0.196, 0.29, 0.105, 0.014, 0.014, 0.02, INK],
      ['top', 0.06, 0.22, 0.178, 0.06, 0.06, 0.03, '#b9bcc2', { rough: 0.3 }]],
  },
  paloma: {
    name: 'Paloma', skin: '#b27a55', hair: '#2a1c18', top: '#e9dcc4', cuff: '#d8c8aa', legs: '#4a5a74', boots: '#7a5138', lip: '#8f4a40', wide: 0.93, tall: 0.89, style: 'bun', bare: true,
    extra: [...apron('#3d6fa8', '#315c8e'),
      // dry clay on the apron
      ['top', -0.1, 0.1, 0.162, 0.06, 0.05, 0.006, '#c9b49a', { rough: 0.95 }], ['top', 0.12, 0.33, 0.162, 0.05, 0.035, 0.006, '#c9b49a', { rough: 0.95 }],
      // the scarf round her hair
      ['head', 0, 0.39, 0.0, 0.4, 0.1, 0.38, '#d9604c'], ['head', 0, 0.33, 0.165, 0.38, 0.05, 0.03, '#d9604c'], ['head', 0.09, 0.43, 0.15, 0.1, 0.07, 0.06, '#e88a6e', { turn: [0, 0, 0.5] }]],
  },
  edie: {
    name: 'Edie', skin: '#e3ad86', hair: '#d8dade', top: '#3f8a55', cuff: '#32714a', legs: '#6b5a78', boots: '#4a3a34', lip: '#b5654f', wide: 0.97, tall: 0.84, style: 'bun',
    extra: [...glasses('#4a3026'),
      // the cream blouse in the opening of the green cardigan, its wooden buttons, and her badges
      ['top', 0, 0.42, 0.147, 0.14, 0.38, 0.012, CLOUD], ['top', 0, 0.61, 0.1, 0.24, 0.06, 0.13, CLOUD],
      ['top', 0, 0.5, 0.156, 0.024, 0.024, 0.01, '#8a5a34'], ['top', 0, 0.4, 0.156, 0.024, 0.024, 0.01, '#8a5a34'], ['top', 0, 0.3, 0.156, 0.024, 0.024, 0.01, '#8a5a34'],
      ['top', -0.15, 0.48, 0.152, 0.055, 0.055, 0.014, '#3f9fd6'], ['top', -0.16, 0.39, 0.152, 0.045, 0.045, 0.014, '#e2604c'], ['top', 0.15, 0.46, 0.152, 0.05, 0.05, 0.014, '#7a3b69']],
  },
  dayo: {
    name: 'Dayo', skin: '#6e432c', hair: '#171210', top: '#d4443a', cuff: '#b23730', legs: '#3b4a68', boots: '#f0ece4', lip: '#5a2a24', wide: 0.84, tall: 0.76, style: 'crop',
    extra: [['top', 0, 0.56, -0.13, 0.36, 0.16, 0.12, '#bd3a32'], ['top', 0, 0.17, 0.15, 0.3, 0.15, 0.02, '#bd3a32'],
      ['top', -0.05, 0.47, 0.152, 0.014, 0.14, 0.012, CLOUD], ['top', 0.05, 0.47, 0.152, 0.014, 0.14, 0.012, CLOUD],
      // the headphones round his neck
      ['top', -0.13, 0.63, 0.08, 0.05, 0.1, 0.12, INK], ['top', 0.13, 0.63, 0.08, 0.05, 0.1, 0.12, INK], ['top', 0, 0.63, -0.1, 0.26, 0.04, 0.05, '#3f9fd6']],
  },
  rowan: {
    name: 'Rowan', skin: '#d9a07c', hair: '#8a4a2c', top: '#4a6a94', cuff: '#3b567a', legs: '#2f3440', boots: '#6e3b34', lip: '#9a5244', wide: 0.9, tall: 0.9, style: 'long',
    extra: [['top', 0, 0.34, 0.147, 0.12, 0.54, 0.012, CLOUD], ['top', -0.16, 0.44, 0.15, 0.08, 0.08, 0.012, '#e2604c'], ['top', 0.16, 0.24, 0.15, 0.09, 0.07, 0.012, '#4f9a52'],
      ['top', 0.15, 0.46, 0.15, 0.07, 0.07, 0.012, '#f0dcc0'], ['top', 0, 0.61, 0.06, 0.3, 0.06, 0.2, '#3b567a']],
  },
};

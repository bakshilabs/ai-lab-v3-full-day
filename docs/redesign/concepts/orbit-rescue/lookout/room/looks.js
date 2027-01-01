// The three people of the night shift as block people of the kit (careers-chapter/place/folk.js). Their colours are those of ../folk.js.
// A look holds boxes only: [part, x, y, z, width, height, depth, colour].
const COPPER = '#b86a48';
const DARK = '#2a1c1e';
const APRON = '#a4694a';
const GREY = '#6f7078';

/** One side of a pair of square glasses: four thin bars round an eye. */
const glass = (s) => [
  ['head', s * 0.083, 0.272, 0.182, 0.118, 0.012, 0.012, COPPER], ['head', s * 0.083, 0.178, 0.182, 0.118, 0.012, 0.012, COPPER],
  ['head', s * 0.137, 0.225, 0.182, 0.012, 0.1, 0.012, COPPER], ['head', s * 0.029, 0.225, 0.182, 0.012, 0.1, 0.012, COPPER],
  ['head', s * 0.184, 0.25, 0.09, 0.01, 0.012, 0.19, COPPER],
];

export const LOOKS = {
  // Farah: long dark hair in a braid, copper glasses, a rust cardigan over a pale shirt
  farah: {
    skin: '#b07850', hair: DARK, top: '#b5482f', cuff: '#8f3524', legs: '#3b4168', boots: '#4a2f2a', lip: '#8f3b3c', wide: 0.95, tall: 0.85, style: 'long',
    extra: [
      ...glass(-1), ...glass(1), ['head', 0, 0.235, 0.182, 0.05, 0.012, 0.012, COPPER],
      ['top', 0, 0.33, 0.143, 0.13, 0.52, 0.012, '#efe3d4'],
      ['top', -0.078, 0.33, 0.148, 0.026, 0.54, 0.012, '#8f3524'], ['top', 0.078, 0.33, 0.148, 0.026, 0.54, 0.012, '#8f3524'],
      ...[0, 1, 2, 3].map((i) => ['top', 0.02, 0.60 - i * 0.1, -0.175, 0.13 - i * 0.012, 0.092, 0.075, DARK]), ['top', 0.02, 0.222, -0.175, 0.07, 0.03, 0.06, '#1fa39b'],
    ],
  },
  // Rafael: broad, grey hair and a grey beard, a teal jumper, a pencil behind his ear
  rafael: {
    skin: '#c18a63', hair: GREY, top: '#1f8d89', cuff: '#166e6c', legs: '#4a4440', boots: '#33261f', lip: '#96504a', wide: 1.12, tall: 0.92, style: 'crop', beard: true,
    extra: [
      ['head', 0, 0.137, 0.174, 0.13, 0.026, 0.014, GREY], ['head', 0.19, 0.285, 0.03, 0.016, 0.016, 0.2, '#d9577f'],
      ['top', 0, 0.025, 0, 0.575, 0.05, 0.3, '#166e6c'], ['top', 0, 0.605, 0, 0.24, 0.05, 0.22, '#166e6c'],
    ],
  },
  // Ingrid: pale hair in a bun, a blue jumper, and a brown work apron with a pocket and a spanner
  ingrid: {
    skin: '#efc4a4', hair: '#dcc0a0', top: '#5f6fb4', cuff: '#4c5a99', legs: '#39435c', boots: '#6a4030', lip: '#b05a55', wide: 0.98, tall: 0.94, style: 'bun',
    extra: [
      ['top', 0, 0.27, 0.15, 0.34, 0.44, 0.016, APRON], ['hips', 0, -0.1, 0.136, 0.4, 0.3, 0.016, APRON],
      ['top', -0.13, 0.55, 0.146, 0.04, 0.16, 0.014, APRON], ['top', 0.13, 0.55, 0.146, 0.04, 0.16, 0.014, APRON],
      ['top', 0, 0.33, 0.161, 0.17, 0.12, 0.012, '#8b5439'], ['top', 0.04, 0.42, 0.161, 0.022, 0.13, 0.012, '#aeb6c2'],
    ],
  },
};

// The three people of Glowbug Works as rows for the kit's block people (careers-chapter/place/folk.js). Both halls use this table.
// Each extra box is [part, x, y, z, width, height, depth, colour].
const stripes = (colour) => [0.14, 0.24, 0.34, 0.44, 0.54].flatMap((y) => [['top', 0, y, 0, 0.482, 0.035, 0.298, colour]]);

export const LOOKS = {
  marit: {
    name: 'marit', skin: '#e6b594', hair: '#5a4a44', top: '#2b426b', sleeve: '#2b426b', cuff: '#3a5483', legs: '#2b426b', boots: '#6b4632', lip: '#b3675a',
    wide: 0.95, tall: 0.95, style: 'bun', bare: true,
    extra: [
      ['top', 0, 0.6, 0.02, 0.3, 0.07, 0.3, '#d9502f'], ['top', 0.06, 0.48, 0.155, 0.08, 0.2, 0.025, '#d9502f'],     // her scarf
      ['hips', 0, 0.06, 0, 0.425, 0.05, 0.262, '#6b4632'],                                                          // a belt
      ['head', 0.19, 0.3, 0.02, 0.018, 0.018, 0.2, '#2c6fb0'],                                                      // a pencil behind her ear
      ['head', -0.12, 0.42, 0.13, 0.1, 0.05, 0.07, '#c9c6c4'],                                                      // a grey lock
    ],
  },
  teo: {
    name: 'teo', skin: '#a86d48', hair: '#241a18', top: '#eef0ee', sleeve: '#eef0ee', cuff: '#3a6ea8', legs: '#46566a', boots: '#d9dcdc', lip: '#7d463a',
    wide: 0.98, tall: 0.92, style: 'crop', bare: true,
    extra: [
      ...stripes('#3a6ea8'),
      ['top', 0, 0.2, 0.15, 0.36, 0.42, 0.016, '#17857f'], ['hips', 0, -0.06, 0.135, 0.38, 0.26, 0.016, '#17857f'],  // his apron
      ['top', -0.13, 0.5, 0.152, 0.035, 0.24, 0.014, '#17857f'], ['top', 0.13, 0.5, 0.152, 0.035, 0.24, 0.014, '#17857f'],
    ],
  },
  hana: {
    name: 'hana', skin: '#eec7a2', hair: '#1c1a20', top: '#f3f4f2', sleeve: '#f3f4f2', cuff: '#dfe3e6', legs: '#6d5a7c', boots: '#8c4a5c', lip: '#b8655f',
    wide: 0.9, tall: 0.86, style: 'long',
    extra: [
      ['hips', 0, -0.12, 0, 0.44, 0.3, 0.27, '#f3f4f2'], ['top', 0, 0.42, 0.14, 0.1, 0.3, 0.02, '#7a88b8'],          // her coat, and the shirt under it
      ['head', 0.15, 0.37, 0.16, 0.09, 0.03, 0.03, '#d9482b'],                                                     // a hair clip
      ['top', -0.13, 0.46, 0.152, 0.016, 0.09, 0.016, '#2b4aa0'], ['top', -0.1, 0.46, 0.152, 0.016, 0.09, 0.016, '#d9482b'], ['top', -0.07, 0.46, 0.152, 0.016, 0.09, 0.016, '#17908a'],
    ],
  },
};

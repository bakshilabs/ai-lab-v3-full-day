// The looks of the three block people of the Lantern Room test, for the kit's proof. Each game keeps its own table like this one.
const PALE = '#dfe4e6';
const WHITE = '#f4f4f1';

export const LOOKS = {
  marisol: {
    skin: '#b98362', hair: '#2a1d1a', top: '#256f4b', cuff: '#1c573a', legs: '#3a4f70', boots: '#3a2c26', lip: '#8f4a40', wide: 0.95, tall: 0.855, style: 'long',
  },
  kwesi: {
    skin: '#5b3926', hair: '#17130f', top: '#983339', cuff: '#77262c', legs: '#23262e', boots: '#6a4a36', lip: '#3a1a16', wide: 0.95, tall: 0.9, style: 'crop', beard: true,
    extra: [['top', 0, 0.31, 0.143, 0.16, 0.6, 0.012, '#23262e']],
  },
  cedric: {
    skin: '#e2ab8d', hair: '#b0764a', top: '#e56a24', sleeve: '#9dbcd2', legs: '#2f4460', boots: '#5a3b27', lip: '#a8574a', wide: 1.12, tall: 0.9, style: 'thin', beard: true, bare: true,
    extra: [
      // the bands of his orange vest
      ['top', 0, 0.13, 0, 0.572, 0.05, 0.302, PALE], ['top', 0, 0.33, 0, 0.572, 0.05, 0.302, PALE],
      ['top', -0.13, 0.49, 0, 0.05, 0.27, 0.302, PALE], ['top', 0.13, 0.49, 0, 0.05, 0.27, 0.302, PALE],
      // his helmet
      ['head', 0, 0.36, 0.03, 0.43, 0.03, 0.47, WHITE], ['head', 0, 0.42, 0, 0.39, 0.11, 0.39, WHITE],
      ['head', 0, 0.485, 0, 0.3, 0.04, 0.31, WHITE], ['head', 0, 0.47, 0, 0.07, 0.1, 0.4, WHITE],
    ],
  },
};

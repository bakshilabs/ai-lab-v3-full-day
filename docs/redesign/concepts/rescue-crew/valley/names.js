// The looks of everyone in the valley (DIRECTION.md section 4, "The people, by name and role"), as plain data with no drawing in it, so that
// both the 3D people (folk.js) and the small portraits on cream notes (cards.js) are made from the same colours.
export const SKINS = ['#f2cba4', '#d9a679', '#b07a52', '#7d5238', '#f6dcc0', '#5e3d2a'];
export const HAIRS = ['#2a1d14', '#5a3720', '#8a5a2e', '#c98a3e', '#1a1a22', '#9a3e26', '#c9c4bc', '#e8e2d8'];
export const NAMED = {
  // the crew
  ife: { k: 1.08, skin: SKINS[3], hair: HAIRS[6], style: 'braids', shirt: '#f0e6d4', coat: '#d65a48', legs: '#2c2a38', boots: '#3a2418', scarf: true, mug: true },
  sam: { k: 0.98, skin: SKINS[0], hair: HAIRS[1], style: 'short', shirt: '#3e8f5a', legs: '#2b3a55', boots: '#2a2a33', headset: true, chair: true, pad: true },
  juno: { k: 0.96, skin: SKINS[1], hair: HAIRS[4], style: 'long', shirt: '#e9e2d4', jacket: '#3d5fa8', legs: '#2b3a55', boots: '#4a3020', hat: '#e6e0d6', bobble: '#d65a48', tablet: true },
  bo: { k: 1.06, skin: SKINS[0], hair: HAIRS[5], style: 'short', shirt: '#5a6a8a', jacket: '#f07a2a', legs: '#2f3c58', boots: '#3a2a20', beard: true, broad: true, hat: '#2f3c58' },
  lin: { k: 0.98, skin: SKINS[2], hair: HAIRS[0], style: 'bun', shirt: '#f2f2f2', coat: '#3f78c5', legs: '#24365e', boots: '#1a1a22', bag: '#7a3a2a' },
  kofi: { k: 1.0, skin: SKINS[5], hair: HAIRS[4], style: 'short', shirt: '#e8dcc8', jacket: '#2e8a6a', legs: '#3a3a44', boots: '#3a2418', hat: '#c8743f' },
  // the valley's people
  ade: { k: 0.98, skin: SKINS[3], hair: HAIRS[6], style: 'bald', shirt: '#b8a07a', jacket: '#6a5a8a', legs: '#4a4a58', boots: '#3a2a20', glasses: true },
  kaur: { k: 0.96, skin: SKINS[1], hair: HAIRS[0], style: 'bun', shirt: '#f4f0e8', coat: '#8a3a5a', legs: '#2b3a55', boots: '#2a2a33' },
  dot: { k: 0.9, skin: SKINS[4], hair: HAIRS[7], style: 'curly', shirt: '#e0a0b0', coat: '#9a7ab8', legs: '#5a5a6a', boots: '#3a2a20', glasses: true },
  albert: { k: 0.94, skin: SKINS[0], hair: HAIRS[6], style: 'bald', shirt: '#c8d4e0', jacket: '#4a6a4a', legs: '#5a4a3a', boots: '#3a2a20', hat: '#7a4a3a' },
  finch: { k: 1.0, skin: SKINS[4], hair: HAIRS[6], style: 'short', shirt: '#e8e2d0', coat: '#7a6a4a', legs: '#4a4a58', boots: '#2a2a33', hat: '#3a5a3a' },
  wyn: { k: 1.02, skin: SKINS[0], hair: HAIRS[3], style: 'long', shirt: '#c84a3a', jacket: '#5a6a3a', legs: '#3a3a44', boots: '#3a2a20', hat: '#8a6a3a' },
  bell: { k: 0.95, skin: SKINS[2], hair: HAIRS[6], style: 'curly', shirt: '#7aa06a', coat: '#c8743f', legs: '#4a4a58', boots: '#3a5a3a' },
  pell: { k: 0.97, skin: SKINS[0], hair: HAIRS[2], style: 'bun', shirt: '#e8e2d0', jacket: '#2a5a8a', legs: '#2b3a55', boots: '#2a2a33', hat: '#c84a6a' },
  mo: { k: 1.0, skin: SKINS[2], hair: HAIRS[0], style: 'short', shirt: '#f2f2f2', jacket: '#2a6a7a', legs: '#2b3a55', boots: '#2a2a33', beard: true },
  bea: { k: 0.94, skin: SKINS[3], hair: HAIRS[6], style: 'curly', shirt: '#f0d8a8', coat: '#b8483a', legs: '#3a3a44', boots: '#3a2418', hat: '#4a8a5a', bobble: '#f2ece0' },
  tobi: { k: 0.66, skin: SKINS[3], hair: HAIRS[0], style: 'short', shirt: '#3aa0d8', jacket: '#3aa0d8', legs: '#2b3a55', boots: '#c84a3a', hat: '#c84a3a', bobble: '#f2ece0' },
  lila: { k: 0.55, skin: SKINS[3], hair: HAIRS[0], style: 'curly', shirt: '#e07ab0', jacket: '#e07ab0', legs: '#5a3a7a', boots: '#2a6a5a', hat: '#5a3a7a', bobble: '#f2ece0' },
  jas: { k: 0.82, skin: SKINS[1], hair: HAIRS[4], style: 'long', shirt: '#2a9a8a', jacket: '#2a9a8a', legs: '#2b3a55', boots: '#2a2a33', hat: '#e86a3a' },
  ravi: { k: 0.84, skin: SKINS[1], hair: HAIRS[4], style: 'short', shirt: '#8a5ac8', jacket: '#8a5ac8', legs: '#3a3a44', boots: '#2a2a33', hat: '#2a6aa8' },
  pia: { k: 0.6, skin: SKINS[1], hair: HAIRS[4], style: 'bun', shirt: '#e8a03a', jacket: '#3ab0a0', legs: '#c84a6a', boots: '#2a2a33', hat: '#c84a6a', bobble: '#f2ece0' },
  pop: { k: 0.96, skin: SKINS[0], hair: HAIRS[7], style: 'bald', shirt: '#c8b89a', jacket: '#7a5a3a', legs: '#4a4a58', boots: '#3a2a20', beard: true, cap: '#3a4a5a' },
  eli: { k: 0.66, skin: SKINS[0], hair: HAIRS[3], style: 'short', shirt: '#c84a3a', jacket: '#3a7ac8', legs: '#2b3a55', boots: '#2a2a33', hat: '#e8dcc8' },
  baker: { k: 1.0, skin: SKINS[1], hair: HAIRS[1], style: 'short', shirt: '#f6f1e6', apron: '#f6f1e6', legs: '#4a4a58', boots: '#3a2a20', bakerHat: true },
};

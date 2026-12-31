// Sample A: the Lantern Room with the Twin's water at the high point of the September storm. ?light=day | dusk | storm, ?step=0 to 72
import { makePlace, ready } from './place.js';
import { stepAt } from './water-model.js';
const Q = new URLSearchParams(location.search), light = ['day', 'dusk', 'storm'].includes(Q.get('light')) ? Q.get('light') : 'day';
const P = makePlace({ light, view: 'room', step: Q.has('step') ? +Q.get('step') : light === 'storm' ? stepAt('00:50') : stepAt('01:10') });
addEventListener('keydown', () => { if (light === 'storm') P.flash(1); }); ready(P);

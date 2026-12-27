// demo.js: the page behind the card, with everything that must be out of sight while it shows: Florence's band, the corner button, a sign that can be pressed and the glass.
import { $, setPlace, ui } from '../../level-kit/shell.js';
import { cornerButton } from '../../pressable/pressable.js';
import { briefing } from '../briefing.js';
const Q = new URLSearchParams(location.search), id = Q.get('id') || 'fest', view = $('view');
setPlace({ label: '' }); const place = document.createElement('div'); place.id = 'place'; if (Q.get('at')) place.style.backgroundImage = `url("../../${Q.get('at')}")`; view.prepend(place);
const demo = window.demo = { presses: 0, started: 0, over: 0 }; view.addEventListener('pointerdown', () => { demo.presses++; });
ui({ say: [], tray: [] }); cornerButton({ into: view, map: () => {}, buttonClass: 'btn' });
const sign = document.createElement('div'); sign.className = 'plate tap'; sign.style.cssText = 'left:300px;top:200px'; $('plates').append(sign);
const glass = document.createElement('div'); glass.className = 'disc-glass'; document.querySelector('.band').append(glass);
demo.again = () => briefing({ id, text: window.TEXT, onStart: () => { demo.started++; } }).then(() => { demo.over++; });
demo.again(); demo.ready = true;

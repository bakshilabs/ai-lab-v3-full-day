// view.js: shows one place by itself, for builders. What it leaves on window.kit is used by shoot.mjs, compare.mjs and speed.mjs.
import * as stage from '../../level-kit/stage.js';
import { lookOn } from '../shell/look.js';
import { loadPlace, showStill } from './place.js';

const words = new URLSearchParams(location.search);
const began = performance.now();
const still = words.has('still') ? showStill(words.get('web')) : null;
const look = lookOn(stage);
const place = await loadPlace(stage, words.get('web'), { state: words.get('state') || undefined, camera: words.get('camera') || undefined });
const extra = words.get('scene') ? await import(new URL(words.get('scene'), location.href).href) : null;
const people = extra ? await extra.scene(place, stage, words) : {};

stage.setScene(place.s);
stage.start();
if (still) {
  await still.leave();
}

/** Draws pictures one after another as fast as the card can, and gives the time of one. It waits for the card at the end. */
async function speed(pictures = 120) {
  const r = stage.renderer;
  const gl = r.getContext();
  const dot = new Uint8Array(4);
  const wait = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, dot);
  const go = (n) => {
    const from = performance.now();
    for (let i = 0; i < n; i++) {
      r.info.reset();
      place.tick(i / 60, 1 / 60);
      r.setRenderTarget(null);
      r.render(place.scene, stage.cam);
    }
    r.setRenderTarget(null);
    wait();
    return (performance.now() - from) / n;
  };
  go(20);
  const times = [go(pictures), go(pictures), go(pictures)].sort((a, b) => a - b);
  return times[1];
}

/** How many triangles and pieces one picture draws, and how many dots all pictures of the place have on the card. */
function count() {
  let triangles = 0;
  let pieces = 0;
  place.scene.traverseVisible((o) => {
    if (o.isMesh && o.material.visible !== false && !o.userData.patch) {
      const g = o.geometry;
      triangles += (g.index ? g.index.count : g.attributes.position.count) / 3;
      pieces++;
    }
  });
  return { triangles, pieces, patches: place.light.things.length };
}

window.kit = { stage, place, people, look, speed, count, ms: performance.now() - began, ready: true };

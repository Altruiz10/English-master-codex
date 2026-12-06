// sfx.mjs — sound effects only, every time read from timeline.js CUES (the same numbers as the picture).
// Material = paper and wood. Blooms climb the D-major scale, one note per skill (picture and sound share a shape).
import { DUR, CUES } from './timeline.js';
export { DUR };

export default function score(S) {
  S.space({ room: 0.28, damp: 0.6, width: 0.5 });
  const fx = S.bus('fx', { gain: 0.8, reverb: 0.14 });
  const sc = S.scale('D5', 'major');
  // a paper slide: band-passed noise with a soft swell, not the stock whoosh
  const paper = (dur, tone) => { const n = S.noise(dur, Math.round(tone)); return S.fade(S.bandpass(S.mul(n, S.adsr(n.length, dur * 0.35, dur * 0.2, 0.5, dur * 0.4, dur * 0.6)), tone, 0.9), 0.01, 0.05); };
  for (const c of CUES) {
    if (c.sfx === 'paper') fx.add(paper(0.55, 2400), c.t - 0.12, { gain: 0.55, pan: -0.1 });
    if (c.sfx === 'seed') fx.add(S.mallet(sc(4 + (c.i % 3)) + 12, 0.25, { material: 'wood', bright: 0.4 }), c.t, { gain: 0.32, pan: (c.i - 2.5) / 6 });
    if (c.sfx === 'bloom') fx.add(S.mallet(sc(c.i), 1.2, { material: 'kalimba', bright: 0.6 }), c.t, { gain: 0.55, pan: -0.15 });
    if (c.sfx === 'stamp') { fx.add(S.mallet('D3', 0.5, { material: 'wood', bright: 0.25 }), c.t, { gain: 0.8 }); fx.add(S.click({ tone: 1.4 }), c.t, { gain: 0.4 }); }
    if (c.sfx === 'chime') fx.add(paper(0.8, 1600), c.t, { gain: 0.5 });
  }
}

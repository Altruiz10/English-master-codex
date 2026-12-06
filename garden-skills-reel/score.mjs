// score.mjs — BGM only (SFX live in sfx.mjs so the narration mixer can duck them separately).
// Direction (brief): paper-cut palette — soft 3/4, D major with added 6ths, FM keys + a low sub + kalimba,
// small room, no sidechain pumping. One 3-note motif (D–F#–A) returns at the title and resolves on the end card.
// Voice has priority: sparse, no lead melody under speech, energy follows the sections.
import { DUR, BPM, T, S as SEG, VOICE_END } from './timeline.js';
export { DUR };

export default function score(S) {
  S.tempo(BPM, { beatsPerBar: 3 });
  S.space({ room: 0.32, damp: 0.55, width: 0.6 });
  const keys = S.bus('keys', { gain: 0.42, reverb: 0.22, lowpass: 5200 });
  const low = S.bus('low', { gain: 0.42 });
  const kal = S.bus('kal', { gain: 0.3, reverb: 0.3, pan: 0.15 });
  const air = S.bus('air', { gain: 0.16 });

  // D6 – Gmaj7 – Bm7 – Asus4 (one chord per 3/4 bar)
  const prog = [['D3', '6'], ['G2', 'maj7'], ['B2', 'min7'], ['A2', 'sus4']];
  const bars = Math.ceil(DUR / S.bar(1));
  const sc = S.scale('D4', 'major');
  for (let bar = 0; bar < bars; bar++) {
    const t = S.bar(bar), [root, q] = prog[bar % 4];
    if (t >= DUR) break;
    const garden = t >= SEG.s1[0] - 0.5 && t < SEG.howto_a[0];
    const ending = t >= T.endcard;
    // keys: one soft chord per bar, voiced up an octave, lighter during the dense explanations
    keys.add(S.keys(S.chord(S.midi(root) + 12, q), S.bar(1) * 0.95, { decay: 1.6, index: 1.2 }), t, { gain: ending ? 0.75 : 0.6 });
    // low: a sub root on beat 1 (enters with the title, so the opening stays airy)
    if (t >= T.title - 0.3) low.add(S.sub(root, S.bar(1) * 0.9, { harm: 0.12 }), t, { gain: 0.8 });
    // kalimba: a quiet broken chord on beats 2–3 while the garden grows (the "growing" texture)
    if (garden) {
      const notes = S.chord(S.midi(root) + 24, q);
      kal.add(S.mallet(notes[1], 0.8, { material: 'kalimba', bright: 0.45 }), t + S.beat(1), { gain: 0.35 });
      kal.add(S.mallet(notes[2], 0.8, { material: 'kalimba', bright: 0.45 }), t + S.beat(2), { gain: 0.3 });
    }
  }
  // the motif D–F#–A: stated when the title lands, answered (and resolved up to D) on the end card
  const motif = (t0, notes, g) => notes.forEach((n, i) => kal.add(S.mallet(n, 1.6, { material: 'kalimba', bright: 0.55 }), t0 + i * S.beat(0.5), { gain: g }));
  motif(T.title, [sc(0), sc(2), sc(4)], 0.75);
  // resolution: a single low D when the voice has finished (the sign-off line is spoken over the soft bed)
  kal.add(S.mallet('D4', 1.0, { material: 'kalimba', bright: 0.5 }), VOICE_END + 0.1, { gain: 0.8 });
  // a faint room tone keeps silences "paper", not digital
  air.add(S.ambience(DUR, { kind: 'room', amount: 0.5 }), 0);
}

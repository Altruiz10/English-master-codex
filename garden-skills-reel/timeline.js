// timeline.js — single source of truth for time, imported by the page (picture) and the score (sound).
// Narration-led. Segment times are MEASURED from audio/narration.json (Edge-TTS, pt-BR-AntonioNeural,
// alignment = tts-segments: sentence level, no word timings). PRE = breath before the voice (user chose
// "60 s with end card": 1 s intro, voice, then the end card holds to 60 s).

export const PRE = 1.0;

// measured [start, end] in narration.wav seconds
const N = {
  hook_a: [0.000, 5.256], hook_b: [5.256, 8.760], concept: [8.760, 13.584], repo: [13.584, 17.784],
  s1: [17.784, 20.928], s2: [20.928, 25.728], s3: [25.728, 28.896], s4: [28.896, 31.656],
  s5: [31.656, 35.520], s6: [35.520, 40.128], howto_a: [40.128, 44.544], howto_b: [44.544, 48.240],
  close_a: [48.240, 51.456], close_b: [51.456, 54.480], mag: [54.480, 58.008],
};
/** segment id → [start, end] on the video clock */
export const S = Object.fromEntries(Object.entries(N).map(([k, [a, b]]) => [k, [a + PRE, b + PRE]]));
export const VOICE_END = S.mag[1];
export const DUR = 60;

// The six skills, in narration order (s1..s6). `dir` = real folder name in .claude/skills.
export const SKILLS = [
  { seg: 's1', dir: 'motion-showreel',        pt: 'Vídeos animados por código' },
  { seg: 's2', dir: 'web-video-presentation', pt: 'Texto → apresentação narrada' },
  { seg: 's3', dir: 'web-design-engineer',    pt: 'Páginas e interfaces' },
  { seg: 's4', dir: 'gpt-image-2',            pt: 'Gera e edita imagens' },
  { seg: 's5', dir: 'beautiful-article',      pt: 'Qualquer fonte → artigo bonito' },
  { seg: 's6', dir: 'kb-retriever',           pt: 'Busca na sua base local' },
];

// ── picture events shared with the sound (one variable each, never two hand-written numbers) ──
export const T = {
  ground: 0.0,                        // first paper strip rises (hook, frame 0)
  question: 0.3,                      // the question lines spring in (hook: motion inside the first second)
  seeds: S.hook_b[0] + 0.25,          // six seed packets drop in, one by one
  packet: S.concept[0] + 0.1,         // one packet comes forward and opens: SKILL.md
  title: S.repo[0] + 0.15,            // "Garden Skills" lands
  terraces: S.repo[1] - 1.5,          // six terraces rise; packets fall into them as seeds
  agents: S.howto_a[0] + 0.15,        // agent name tags
  folder: S.howto_b[0] + 0.1,         // the project folder appears, the flowers fly into it
  badge: S.close_a[0] + 0.2,          // GRÁTIS · MIT badge stamps on
  endcard: S.close_b[0] + 0.1,        // end card with the link, holds to the end
  magazine: S.mag[0] + 0.1,           // "Oficina de Automação" appears on the end card with the spoken line
};
export const SEED_STEP = 0.34;        // s between seed packets
export const FLY_STEP = 0.22;         // s between flowers flying into the folder
export const bloomAt = i => S[SKILLS[i].seg][0] + 0.55;   // the flower opens a little after the sentence starts

export const SHOTS = [
  { id: 'hook',    t0: 0,              t1: S.concept[0] },
  { id: 'concept', t0: S.concept[0],   t1: S.repo[0] },
  { id: 'repo',    t0: S.repo[0],      t1: S.s1[0] },
  { id: 'garden',  t0: S.s1[0],        t1: S.howto_a[0] },
  { id: 'howto',   t0: S.howto_a[0],   t1: S.close_a[0] },
  { id: 'close',   t0: S.close_a[0],   t1: DUR },
];

export const CUES = [
  { t: T.ground, sfx: 'paper' },
  ...[0, 1, 2, 3, 4, 5].map(i => ({ t: T.seeds + i * SEED_STEP, sfx: 'seed', i })),
  { t: T.packet, sfx: 'paper' },
  { t: T.terraces, sfx: 'paper' },
  ...SKILLS.map((_, i) => ({ t: bloomAt(i), sfx: 'bloom', i })),
  ...[0, 1, 2, 3, 4, 5].map(i => ({ t: T.folder + 0.6 + i * FLY_STEP, sfx: 'seed', i })),
  { t: T.badge, sfx: 'stamp' },
  { t: T.endcard, sfx: 'chime' },
  { t: T.magazine, sfx: 'bloom', i: 5 },
];

// QA hints: the end card is a deliberate hold
export const HOLDS = [[T.endcard + 1.2, DUR]];   // the end card is a deliberate hold; the magazine line is read over it
export const DROPS = [];

// beat helpers kept for the score (soft 3/4 waltz feel per the paper-cut sound palette)
export const BPM = 84;
export const BEAT = 60 / BPM;
export const BAR = BEAT * 3;
export const b = n => n * BEAT;
export const revealOn = (hit, dur, reveal = 0) => hit - reveal * dur;

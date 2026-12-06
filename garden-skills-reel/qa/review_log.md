# Review log — Garden Skills reel

## Final export (out/final.mp4)
- Built with `sh build.sh` (SIZE=1080x1920, FPS=30, AUDIO=file → audio/final.wav). Render: ~2 min, 47 ms/frame.
- Technical checks: ALL PASS (decode, size, fps, 60.000 s, 1800 frames, audio, no black frames, −14.3 LUFS, −1.1 dBTP).
- Determinism: PASS (6 frames identical across render orders).
- Narration check: PASS (voice hash matches the mix; 14 segments, 54.48 s; text identical to the approved script).

## Human review (qa/final-sheet.png, qa/final-phone.png, qa/final-audio-wave.png)
- "Sudden jumps" flagged at 10.1, 14.8, 17.4, 41.4, 52.7 s: all are deliberate fast springs (packet to the spotlight,
  title landing, terraces rising, garden shrinking, end-card slide). Not glitches.
- Frozen stretches ≥ 0.8 s (e.g. 1.4–6.6 s, 20–26.8 s, 43–45 s): the picture rests while the voice explains; only a gentle
  plant sway moves. Accepted for a didactic, voice-led piece; the strongest candidate for a v2 (more life in the garden list).
- Phone-size legibility: main copy readable. The miniature garden during "howto" (41–49 s) has small labels — it is a recap,
  not information the voice is giving at that moment.
- Audio WARN "thin low end": deliberate (delicate bed under speech, keeps the voice clear on phone speakers).

## Top 3 remaining issues
1. The garden section (19–41 s) is mostly static between blooms — could add a slow camera drift or leaves moving.
2. The miniature garden labels at 41–49 s are too small to read on a phone.
3. Hook text sits alone for ~5 s before the seed packets arrive.

## Facts to re-check before publishing
- Six skills, MIT license, works with Claude Code / Cursor / Codex (README of ConardLi/garden-skills, commit f2d7ade).

## Third-party assets
- Fonts (SIL OFL, via @fontsource on npm): Fraunces, Nunito, JetBrains Mono.
- Voice: Microsoft Edge read-aloud (pt-BR-AntonioNeural) through the open-source `edge-tts` client — check Microsoft's terms
  before commercial use.
- Music and SFX: synthesized in code (score.mjs, sfx.mjs). No samples.

## Revisão 2 — fecho com a revista (pedido do usuário)
- Adicionada a frase narrada "Um conteúdo da revista Oficina de Automação." (segmento `mag`, texto escolhido pelo usuário entre as opções).
- Cartela final: "um conteúdo da revista / Oficina de Automação" em texto, sem logo (escolha do usuário). Nenhum slogan, site ou logo inventado.
- Voz: 58,008 s + 1 s de abertura = termina em 59,0 s dentro dos 60 s. Sincronia em nível de frase.
- Re-verificado: narration check PASS, determinismo PASS, QA técnica do MP4 (ver saída do build).

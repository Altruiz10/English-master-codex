# brief — Garden Skills (Reels, 1 min)

<role>
Motion designer + creative coder. Vídeo explicativo vertical, feito em código, narrado.
</role>

<inputs>
Tema: o repositório github.com/ConardLi/garden-skills — o que é uma skill e o que fazem as 6 skills da coleção.
Observador deve lembrar: "Garden Skills = 6 skills prontas que você copia para a pasta do seu projeto".
Fonte do conteúdo: README.md e SKILL.md do repositório (commit f2d7ade, 2026-11-19), lidos e verificados nesta sessão.
  Fatos usados: 6 skills; licença MIT; compatível com Claude Code, Cursor, Codex (e Gemini CLI, OpenCode);
  instalação manual = copiar a pasta para .claude/skills/<nome>/. Excluído de propósito: o anúncio de API paga no topo do README.
Especificação: 60 s (alvo; conflito com a voz em aberto, ver confirmações) · vertical · 1080×1920 · 30 fps.
Público / plataforma: Instagram Reels (pedido do usuário); público curioso sobre agentes de IA, pt-BR (inferido).
Acompanhar produção em tempo real: não solicitado.
BGM: síntese por IA (score.mjs, nível 1), leve, abaixo da voz.
Efeitos sonoros: síntese por IA, poucos, só em eventos com significado.
Narração: TTS lendo o roteiro aprovado pelo usuário.
  Origem do roteiro: rascunhado pelo Claude a partir do README; o usuário o revisou e aprovou ("Ok") antes da síntese.
  Arquivo: tts/script.json (11 segmentos, texto aprovado, sem edições).
  Provedor: adaptador próprio tts/edge-tts.mjs → Microsoft Edge read-aloud (gratuito, sem chave). Voz: pt-BR-AntonioNeural
  (usuário pediu voz masculina). Rede: host speech.platform.bing.com liberado no ambiente "Vídeos com voz Edge-TTS".
  Duração real: 53,256 s · timeline por segmento: audio/narration.json (alignment = tts-segments, nível de frase).
</inputs>

<confirmations>
Requisitos: confirmados pelo usuário ("Ok") — tema, 60 s, vertical/Reels, narração TTS, BGM e SFX sintetizados. Voz: masculina.
Conflito de duração: voz = 54,48 s (14 frases; texto idêntico ao aprovado, só dividido por frase) vs. alvo = 60 s →
  usuário escolheu "60 s com cartela final": PRE = 1 s, voz até 55,48 s, cartela segura até 60 s (HOLDS).
Style frames: usuário escolheu A · Jardim de papel. Voz Antonio aprovada ("gostei dessa voz").
Preview: o workspace editor.mjs roda em 127.0.0.1 e não é acessível pelo navegador do usuário (sessão na nuvem).
  Usuário autorizou explicitamente um MP4 de revisão (out/revisao.mp4) no lugar do workspace. Exportação final: APROVADA pelo usuário — "Pode fazer o vídeo mp4. Eu aprovo" (enviado durante o render da revisão).
  Exportado com: AUDIO=file AUDIO_FILE=audio/final.wav SIZE=1080x1920 FPS=30 sh build.sh (sem subframes/grain).
</confirmations>

<direction>
Formato: J — explicação narrada (formats.md). Estrutura narrada; a imagem segue a voz.
Referências: (1) páginas de "garden/plant-list" de catálogos de sementes — aprender: uma linha por espécie, etiqueta curta,
  crescimento como revelação. Não copiar: ilustração ou marca. (2) Herbários digitalizados (Kew, NYBG) — aprender: folha de
  espécime + etiqueta datilografada como forma de catalogar. Não copiar: nenhuma imagem real.
Estruturas candidatas:
  1. Lista que cresce: 6 itens brotam um por frase (escolhida — a narração É uma lista; o crescimento torna "6" contável).
  2. Antes/depois: agente sem skills vs. com skills — descartada, exigiria afirmar ganhos não documentados.
  3. Uma pasta que se abre em jardim (um único plano contínuo) — guardada como transição de abertura.
Direções (style frames, t = 37,5 s, qa/directions.png):
  A · Jardim de papel — paper-cut (grupo Artesanal). Sinais: camadas de papel com sombra; borda de corte clara; flores como
      "rótulo" de cada skill. Clichê invertido: nada de mar/crepúsculo, nada de livro pop-up abrindo e fechando.
  B · Terminal claro — terminal-ascii (grupo Retrô/tela). Sinais: árvore de diretórios REAL (`tree -d -L 1 .claude/skills`,
      tree v2.1.1, ordem alfabética, "7 directories" porque o tree conta a raiz); comando digitado com cursor; flor em ASCII.
      Clichê invertido: fundo claro em vez de preto/verde, sem chuva de caracteres, sem "ACCESS GRANTED".
  C · Herbário — estilo próprio (fora do catálogo). Regras: papel creme, desenho a tinta de traço único, fitas adesivas,
      etiqueta datilografada (espécie = nome da pasta, função = o que faz, habitat = .claude/skills/), carimbo vermelho "MIT"
      como único acento de cor, abas 01–06 como progresso. Movimento: a planta se desenha; as folhas empilham.
Proibido (todas): fundo escuro + texto centralizado + gradiente roxo-azul + brilho; tudo surgindo ao mesmo tempo;
  inventar recursos ou números; texto menor que 30 px a 1080 de largura; impact+crash a cada tempo forte.
</direction>

<structure>
| Plano / segmentos | Mudança explicada | Estado do objeto início→fim | Herança | Evento (medido) |
|---|---|---|---|---|
| hook (hook) | "agentes podem aprender habilidades" | vazio → 6 sementes | — | 0–8,64 |
| concept (concept) | skill = pasta de instruções carregada sob demanda | uma pasta/semente se abre | sementes | 8,64–13,46 |
| repo (repo) | o nome: Garden Skills, ConardLi | título se assenta | pasta → jardim | 13,46–17,66 |
| garden (s1..s6) | uma skill por frase | item i cresce no início de s_i | o mesmo jardim | 17,66–40,01 |
| howto (howto) | funciona em vários agentes; copiar a pasta | jardim → pasta .claude/skills/ | as 6 plantas | 40,01–48,00 |
| close (close) | grátis, MIT, procure no GitHub | cartela final | — | 48,00–53,26 + cartela |
</structure>

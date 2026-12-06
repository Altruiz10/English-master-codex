Quero usar nesta sessão uma narração em português do Brasil com a voz gratuita **pt-BR-AntonioNeural** (Microsoft Edge read-aloud, via o pacote Python `edge-tts`). Não use ElevenLabs nem outra voz paga. Siga estes passos:

1. **Rede:** o `edge-tts` precisa acessar o host `speech.platform.bing.com`. Se o ambiente desta sessão bloquear esse host, proponha liberar **só esse host** com as ferramentas de ambiente (get_environment → update_environment ou create_environment). Eu aprovo no aviso.

2. **Instalação** (ambiente virtual isolado, fora de qualquer pasta que vá para o git):
   ```bash
   python3 -m venv .venv && .venv/bin/pip install -q edge-tts
   printf '.venv/\n' >> .gitignore
   ```

3. **Detalhe importante do contêiner:** o `edge-tts` ignora o proxy HTTPS do ambiente e falha com erro de DNS ("Name or service not known"). Passe o proxy explicitamente com `--proxy "$HTTPS_PROXY"`:
   ```bash
   .venv/bin/edge-tts --proxy "$HTTPS_PROXY" \
     --voice pt-BR-AntonioNeural \
     --text "Texto que eu aprovar." \
     --write-media narracao.mp3
   ```
   - Para textos longos, use `--file roteiro.txt` em vez de `--text`.
   - Para ajustar a velocidade, use, por exemplo, `--rate=-5%` (mais lento) ou `--rate=+8%` (mais rápido).
   - Outras vozes pt-BR gratuitas, caso eu peça: `pt-BR-FranciscaNeural` (feminina) e `pt-BR-ThalitaMultilingualNeural` (feminina).

4. **Regras:**
   - Só sintetize textos que eu escrevi ou aprovei. Não reescreva o roteiro sem me mostrar antes.
   - Gere primeiro uma amostra curta para eu ouvir e depois o áudio completo.
   - Não imprima nem salve a URL do proxy em arquivos ou logs.
   - Para vídeo, divida o roteiro em frases e gere um arquivo por frase. Assim os tempos de cada frase são medidos de verdade (com `ffprobe`) e a imagem pode mudar exatamente na troca de frase.

Comece verificando se o host está acessível e me mande a amostra com a frase: "Olá! Esta é a voz do Antonio para a nossa revista."

# chess-shorts-kit

Gerador de Shorts de xadrez verticais (1080×1920) em Remotion: um PGN e uma música viram um MP4 em que cada lance pousa numa batida, e os lances classificados ganham ícone (o brilhante ganha também clarão e zoom).

## Comandos

- `npm test`: os testes (vitest).
- `npx tsc --noEmit`: checagem de tipos.
- `npm run studio -- videos/<nome>`: prévia no navegador.
- `npm run render -- videos/<nome>`: gera `videos/<nome>/out/short.mp4`.
- `npx remotion still src/index.ts Short /tmp/quadro.png --frame=N --public-dir=videos/<nome>`: um quadro só, para conferir uma mudança visual.

## Como um vídeo é feito

1. `scripts/render.ts` confere a pasta do vídeo e chama `remotion render` com ela como `--public-dir`.
2. `src/Root.tsx`, no `calculateMetadata`, lê `script.json` e `game.pgn` dessa pasta e chama `loadVideo` (`src/load.ts`).
3. `loadVideo` usa `readScript` (`src/script.ts`), `readGame`/`sliceGame`/`findMove` (`src/chess/game.ts`) e `buildTimeline` (`src/timeline.ts`). Cada erro diz o arquivo e o campo.
4. `src/Short.tsx` desenha cada quadro: `stateAt` diz onde cada peça está e qual lance está deslizando; `src/effects.ts` diz o ícone, o clarão e o zoom.

As peças têm `id` igual à casa onde começaram a partida, para o React seguir a mesma peça durante o deslize (inclusive no roque, no en passant e na promoção).

## Convenções

- **Teste antes do código:** toda função nova em `src/*.ts` ou `scripts/*.ts` ganha um teste em `test/` que falha primeiro. A lógica fica em funções puras; os componentes React só desenham.
- **Mudança visual:** renderize um quadro com `remotion still` e olhe antes de dizer que ficou pronto.
- **Código em inglês** (nomes, comentários, mensagens de erro); a documentação (`README.md`, `GUIA.md`, este arquivo) em português.
- **Uma pasta por vídeo** em `videos/`; a saída (`out/`) não vai para o git.
- **Nada sem licença no git:** música, imagem, fonte ou som só entra se a licença permitir redistribuir, com o crédito no README.
- As props do vídeo passam por JSON (`calculateMetadata`): só dados simples, nada de funções ou classes.

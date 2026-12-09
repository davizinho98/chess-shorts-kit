# chess-shorts-kit

Faça Shorts de xadrez verticais (1080×1920) com código, a partir de um PGN e de uma música. Cada lance cai numa batida da música, e o lance brilhante ganha "!!", um clarão e um zoom rápido no tabuleiro. É um projeto pequeno e testado, feito para ser o ponto de partida: você abre a pasta no Claude Code e vai transformando no seu próprio gerador de vídeos.

![O demo: a Partida da Ópera, de 13. Rxd7 até o mate](docs/demo.gif)

## Rodando o demo

Precisa do [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
npm install
```

```bash
npm run render -- videos/opera-game
```

O vídeo sai em `videos/opera-game/out/short.mp4`: 8 segundos da Partida da Ópera (Morphy, Paris, 1858), do 13. Rxd7 até o mate.

Para ver o vídeo no navegador e mexer no código com a prévia atualizando sozinha:

```bash
npm run studio -- videos/opera-game
```

## Seu primeiro vídeo

O [GUIA.md](GUIA.md) mostra o caminho: copiar a pasta do demo, trocar a partida e a música, preencher o `script.json` e achar o BPM da música. No fim dele há pedidos prontos para colar no Claude Code e continuar evoluindo o projeto.

## Como funciona

```
game.pgn ──► readGame ──► lances, com cada peça seguida pela casa de onde saiu
script.json ──► readScript ──► título, batidas, classificações
                  buildTimeline ──► cada lance pousa numa batida (bpm + offset)
                  Short.tsx ──► o Remotion desenha cada quadro em React
                  remotion render ──► MP4
```

## O que tem aqui

```
videos/opera-game/    uma pasta por vídeo: game.pgn, script.json, music.mp3
src/chess/game.ts     lê o PGN (roque, en passant, promoção, comentários, variantes)
src/script.ts         lê o script.json e diz qual campo está errado
src/timeline.ts       põe cada lance numa batida
src/load.ts           junta tudo; os erros dizem o arquivo e o campo
src/effects.ts        ícones, clarão e zoom dos lances classificados
src/Short.tsx         o vídeo: título, tabuleiro, peças, música
src/components/       Board, Piece, MoveIcon, Flash, Title
scripts/render.ts     o comando npm run render
test/                 testes (npm test)
CLAUDE.md             o que o Claude Code precisa saber do projeto
```

## Créditos e licenças

- **Código:** MIT (veja [LICENSE](LICENSE)).
- **Peças:** conjunto "cburnett", de Colin M.L. Burnett, publicado no [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Chess_klt45.svg). O autor oferece GFDL, CC BY-SA 3.0, BSD ou GPLv2+, à escolha; aqui elas são usadas sob a BSD ([texto](src/assets/pieces/cburnett/LICENSE.md)).
- **Remotion:** não é MIT. É grátis para pessoas físicas, empresas com até 3 funcionários e organizações sem fins lucrativos, inclusive para uso comercial; empresas maiores precisam da licença paga. Leia [remotion.dev/license](https://www.remotion.dev/license) antes de usar numa empresa.
- **chess.js** (BSD-2-Clause) e **React** (MIT).
- **Música do demo:** uma batida sintética gerada com FFmpeg para este repositório, sem direitos de terceiros. Nos seus vídeos, use só músicas que você tem direito de usar.
- **Partida do demo:** Paul Morphy x Duque Karl de Brunswick e Conde Isouard, Paris, 1858.

<!-- Autor: falta decidir o crédito (@ do X e/ou canal). -->

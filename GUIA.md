# Guia: do zero ao seu primeiro Short

## 1. O que você precisa

- **Node.js 20 ou mais novo:** [nodejs.org](https://nodejs.org). O Remotion já traz o próprio FFmpeg para renderizar.
- **FFmpeg** (opcional): para cortar músicas e fazer GIFs. No Linux, `sudo apt install ffmpeg`; no Mac, `brew install ffmpeg`.
- **Claude Code** (opcional, mas é a graça): é com ele que você vai transformar este kit no seu gerador. O `CLAUDE.md` da raiz já explica o projeto para ele.

## 2. Rodar o demo

```bash
npm install
```

```bash
npm run render -- videos/opera-game
```

Abra `videos/opera-game/out/short.mp4`. Se saiu um vídeo de 8 segundos com a Partida da Ópera, está tudo funcionando.

## 3. Seu primeiro vídeo

Cada vídeo é uma pasta dentro de `videos/` com três arquivos: `game.pgn`, `script.json` e `music.mp3`.

1. **Copie a pasta do demo** com outro nome, por exemplo `videos/meu-video`.
2. **Troque o `game.pgn`** pela sua partida. No Lichess e na maioria dos sites de xadrez, a partida tem uma opção de exportar ou copiar o PGN. Cabeçalhos, comentários e variantes podem ficar: o kit lê só a linha principal.
3. **Troque o `music.mp3`** por uma música que você tem direito de usar.
4. **Preencha o `script.json`:**

```json
{
  "title": "THE OPERA GAME, 1858",
  "handle": "@yourchannel",
  "start": "13. Rxd7",
  "beats": {"bpm": 100, "offset": 0},
  "musicStart": 0,
  "classifications": {"16. Qb8+": "brilliant", "17. Rd8#": "best"},
  "endSeconds": 2,
  "fps": 30
}
```

| Campo | Obrigatório | Padrão | O que é |
|---|---|---|---|
| `title` | sim | | O texto em cima do tabuleiro. |
| `handle` | não | nenhum | O @ embaixo do tabuleiro. |
| `start` | não | o 1º lance | O primeiro lance mostrado. O vídeo abre na posição de antes dele. |
| `beats.bpm` | sim | | As batidas por minuto da música. |
| `beats.offset` | não | `0` | Em que segundo da música cai a primeira batida. |
| `musicStart` | não | `0` | Em que segundo da música o vídeo começa (para começar no refrão, por exemplo). |
| `classifications` | não | nenhuma | Lance → `brilliant`, `great`, `best`, `mistake` ou `blunder`. |
| `endSeconds` | não | `2` | Quanto tempo a posição final fica na tela. |
| `fps` | não | `30` | Quadros por segundo: 24, 25, 30 ou 60. |

**Como escrever um lance:** como no PGN, com o número. As brancas levam um ponto (`"16. Qb8+"`) e as pretas, três (`"16... Nxb8"`). O `+`, o `#` e sinais como `!` podem ficar ou sair.

**Quanto dura o vídeo:** pelo menos 1 segundo na posição inicial, depois um lance por batida, depois `endSeconds`. Com 100 BPM, cada lance leva 0,6 s. Confira se a música é longa o bastante a partir do `musicStart`.

5. **Confira antes de renderizar:**

```bash
npm run studio -- videos/meu-video
```

Se algo estiver errado, a prévia fica vermelha e diz o arquivo, o campo e o lance. Por exemplo: um lance que não existe, ou um campo com texto onde deveria ter número.

6. **Renderize:**

```bash
npm run render -- videos/meu-video
```

## 4. Achar o BPM e o offset

- **BPM:** muitas músicas têm o BPM publicado; procure "nome da música bpm". Outra forma é contar as batidas em 15 segundos e multiplicar por 4.
- **Offset:** abra a música no [Audacity](https://www.audacityteam.org) e veja em que segundo está o primeiro bumbo forte. Esse número é o `offset`.
- **Ajuste fino:** renderize e veja se as peças pousam junto com a batida. Se chegam atrasadas ou adiantadas, mexa no `offset` de 0,05 em 0,05.
- **Ou peça ao Claude:** "Descubra o BPM e o segundo da primeira batida de `videos/meu-video/music.mp3` e preencha o `script.json`."

## 5. Próximos passos para pedir ao Claude

Abra o Claude Code na pasta do kit e cole um destes pedidos. Peça sempre o teste antes do código; o `CLAUDE.md` já combina isso com ele.

- **Classificação automática:** "Use o Stockfish para classificar cada lance da partida e preencher o `classifications` do `script.json` sozinho."
- **Batidas de verdade:** "Detecte as batidas da música e troque o BPM fixo por uma lista com o segundo de cada batida."
- **Som nos lances:** "Toque um som quando a peça pousa e outro na captura, com sons de licença livre (CC0), baixando a música um pouco nessa hora."
- **Thumbnail:** "Crie um comando que gera a thumbnail com o quadro do lance brilhante e o título grande."
- **Título animado:** "Faça o título entrar deslizando de cima com uma mola, e o @ aparecer no fim."
- **Cores por vídeo:** "Deixe o `script.json` escolher as cores do tabuleiro e do fundo."

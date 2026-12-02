# 🎙️ Gerenciador de Podcasts

API que centraliza episódios de podcasts em vídeo, no estilo de um catálogo da Netflix.
Feita com **Node.js e TypeScript usando só o módulo `http` nativo**, sem Express ou outro framework.

> Projeto feito durante a formação Node.js da [DIO](https://www.dio.me). O planejamento das features está em [`docs/app.md`](./docs/app.md).

## O que pratiquei

- Criar um servidor HTTP do zero com `http.createServer`
- Ler a URL e a query string manualmente para decidir a rota
- Separar o código em **controllers → services → repository**
- Ler dados de um arquivo JSON com `fs`

## Rotas

| Método | Rota | O que faz |
| ------ | ---- | --------- |
| GET | `/api/list` | Lista todos os episódios |
| GET | `/api/episode?p=NOME` | Filtra os episódios pelo nome do podcast |

Exemplo:

```bash
curl "http://localhost:3333/api/episode?p=flow"
```

Resposta:

```json
[
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",
    "cover": "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=pQSuQmUfS30",
    "categories": ["saúde", "esporte", "bodybuilder"]
  }
]
```

Se nenhum episódio for encontrado, a API responde `204 No Content`. Rotas que não existem respondem `404`.

## Como rodar

Pré-requisito: Node.js 20 ou mais recente.

```bash
npm install
cp .env.example .env   # define a porta (padrão 3333)
npm run start:dev
```

## Estrutura

```
src/
├── server.ts            # sobe o servidor
├── app.ts               # decide qual controller atende cada rota
├── routes/              # caminhos das rotas
├── controllers/         # montam a resposta HTTP
├── services/            # regras (listar e filtrar)
├── data/                # podcast.json e leitura do arquivo
├── models/              # tipos dos dados
└── utils/               # métodos HTTP e códigos de status
```

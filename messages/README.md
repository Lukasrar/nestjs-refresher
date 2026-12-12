# Messages

API NestJS para criar, listar e consultar mensagens. Este é um projeto
independente dentro do repositório `nestjs-refresher`: execute os comandos a
partir desta pasta; dependências e scripts ficam definidos no `package.json`
local.

## Instalação e execução

```bash
npm install
npm run start:dev
```

A API escuta na porta `3000` por padrão. Defina `PORT` para usar outra porta.

## Rotas

- `GET /messages`: lista as mensagens.
- `POST /messages`: cria uma mensagem usando `{ "content": "..." }`.
- `GET /messages/:id`: consulta uma mensagem pelo ID.

## Testes

```bash
npm test
npm run test:e2e
```

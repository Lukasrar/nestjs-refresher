# nestjs-refresher

Repositório único para projetos e estudos com NestJS. Cada projeto fica em sua
própria pasta e pode manter dependências, scripts e configurações independentes;
o controle de versão é feito somente pelo Git na raiz deste repositório.

## Projetos

- [`messages/`](./messages/): API NestJS para criar, listar e consultar mensagens.

## Executar `messages`

```bash
cd messages
npm install
npm run start:dev
```

Por padrão, a API inicia na porta `3000`. Os testes podem ser executados dentro
da pasta do projeto:

```bash
npm test
npm run test:e2e
```

Novos projetos podem ser adicionados em pastas próprias na raiz, sem inicializar
um repositório Git separado.

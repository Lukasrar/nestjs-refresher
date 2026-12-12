# nestjs-refresher

Repositório único para projetos e estudos com NestJS. Cada projeto fica em sua
própria pasta e pode manter dependências, scripts e configurações independentes;
o controle de versão é feito somente pelo Git na raiz deste repositório.

## Projetos

- [`messages/`](./messages/): API NestJS para criar, listar e consultar mensagens.
- [`di/`](./di/): projeto de estudo de injeção de dependências.
- [`mycarvalue/`](./mycarvalue/): API NestJS para usuários e relatórios de valor de carros.

Cada projeto tem suas próprias dependências e scripts. Execute os comandos a
partir da pasta do projeto correspondente.

## Executar `messages`

```bash
cd messages
npm install
npm run start:dev
```

## Executar `mycarvalue`

```bash
cd mycarvalue
npm install
npm run start:dev
```

Por padrão, as APIs iniciam na porta `3000`. Testes de cada projeto podem ser
executados dentro da respectiva pasta:

```bash
npm test
npm run test:e2e
```

Novos projetos podem ser adicionados em pastas próprias na raiz, sem inicializar
um repositório Git separado.

# Backend Boilerplate

> Backend Boilerplate Profissional em Node.js com Arquitetura Hexagonal, Clean Architecture, SOLID e Domain Driven Design (DDD).

## 📖 Documentação

A documentação completa do projeto está disponível em:

**[DOCUMENTAÇÃO.md](./DOCUMENTATION.md)** — Guia técnico detalhado com:

- Visão geral da arquitetura
- Decisões arquiteturais por sprint
- Padrões e convenções
- Referência de API
- Roadmap

---

## 🏗️ Arquitetura

Este projeto segue rigorosamente os princípios de:

- **Clean Architecture** — Camadas bem definidas com dependências apontando para dentro
- **Hexagonal Architecture** — Ports & Adapters para máximo desacoplamento
- **SOLID** — Princípios de design orientado a objetos
- **Clean Code** — Código legível, manutenível e testável
- **DRY** — Don't Repeat Yourself
- **KISS** — Keep It Simple, Stupid
- **YAGNI** — You Aren't Gonna Need It
- **Repository Pattern** — Abstração de persistência
- **Dependency Injection** — Injeção de dependências manual

## 📁 Estrutura de Pastas

```
backend-boilerplate/
├── src/
│   ├── app.js              # Configuração do Express (sem listen)
│   ├── server.js           # Entry point (listen)
│   ├── config/             # Configurações centralizadas
│   ├── core/               # Núcleo da aplicação (regras universais)
│   │   ├── errors/         # Erros customizados
│   │   ├── middleware/     # Middlewares globais
│   │   ├── interfaces/     # Contratos abstratos
│   │   ├── contracts/      # Contratos de serviços
│   │   ├── logger/         # Interface e implementação de logs
│   │   ├── response/       # Padronização de respostas
│   │   ├── validation/     # Validação genérica
│   │   ├── events/         # Event bus, publisher, subscriber
│   │   ├── utils/          # Utilitários
│   │   └── constants/      # Constantes globais
│   ├── infra/              # Infraestrutura (adaptadores)
│   │   ├── database/       # Abstração de banco de dados
│   │   ├── cache/          # Abstração de cache
│   │   ├── queue/          # Abstração de filas
│   │   ├── mail/           # Abstração de email
│   │   ├── storage/        # Abstração de storage
│   │   ├── http/           # Clientes HTTP
│   │   └── security/       # Segurança (hash, JWT, etc.)
│   ├── modules/            # Módulos de negócio
│   │   └── health/         # Módulo de health check
│   ├── shared/             # Código compartilhado
│   │   ├── helpers/        # Helpers reutilizáveis
│   │   ├── dto/            # DTOs compartilhados
│   │   ├── enums/          # Enums
│   │   ├── schemas/        # Schemas Zod compartilhados
│   │   ├── validators/     # Validadores genéricos
│   │   ├── mappers/        # Mappers genéricos
│   │   └── types/          # Tipos TypeScript
│   └── routes/             # Rotas principais
├── tests/                  # Testes
│   ├── unit/               # Testes unitários
│   ├── integration/        # Testes de integração
│   ├── e2e/                # Testes end-to-end
│   ├── mocks/              # Mocks
│   ├── factories/          # Factories
│   └── helpers/            # Helpers de teste
├── docs/                   # Documentação
│   ├── postman-collection.json
│   └── insomnia-collection.json
├── scripts/                # Scripts utilitários
│   └── generate-module.js  # CLI para gerar módulos
├── docker-compose.yml
├── Dockerfile
├── package.json
├── vitest.config.js
├── eslint.config.js
├── commitlint.config.js
├── .prettierrc
├── .editorconfig
├── .env / .env.example
├── README.md
└── DOCUMENTATION.md        # ← Documentação completa
```

## 🚀 Como usar

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

### Testes

```bash
npm test              # Executa todos os testes
npm run test:watch    # Modo watch
npm run test:coverage # Com cobertura
```

### Lint e Formatação

```bash
npm run lint          # Verifica erros de lint
npm run lint:fix      # Corrige erros de lint
npm run format        # Formata código com Prettier
```

### Docker

```bash
npm run docker:build  # Build das imagens
npm run docker:up     # Inicia containers
npm run docker:down   # Para containers
```

### Gerar novo módulo

```bash
npm run generate:module user
```

## 📚 Documentação da API

Após iniciar o servidor, acesse:

```
http://localhost:3000/api/v1/docs
```

## 🏥 Health Check

```bash
curl http://localhost:3000/api/v1/health
```

## 📝 Licença

MIT

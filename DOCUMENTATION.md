# Backend Boilerplate — Documentação Completa

> Documentação técnica detalhada do Backend Boilerplate Profissional em Node.js com Arquitetura Hexagonal, Clean Architecture, SOLID e Domain Driven Design (DDD).

---

## Índice

1. [Visão Geral](#1-visão-geral)
2. [Arquitetura](#2-arquitetura)
3. [Estrutura de Pastas](#3-estrutura-de-pastas)
4. [Stack Tecnológica](#4-stack-tecnológica)
5. [Configuração e Instalação](#5-configuração-e-instalação)
6. [Decisões Arquiteturais por Sprint](#6-decisões-arquiteturais-por-sprint)
7. [Padrões e Convenções](#7-padrões-e-convenções)
8. [Módulos](#8-módulos)
9. [Testes](#9-testes)
10. [Observabilidade](#10-observabilidade)
11. [Segurança](#11-segurança)
12. [CLI Generator](#12-cli-generator)
13. [Docker](#13-docker)
14. [Referência de API](#14-referência-de-api)
15. [Roadmap](#15-roadmap)

---

## 1. Visão Geral

Este boilerplate foi construído como **base reutilizável** para projetos Node.js profissionais. Não é um projeto de negócio — é uma **arquitetura de referência** que demonstra como estruturar aplicações escaláveis, testáveis e manuteníveis.

### Objetivos

- **Escalabilidade**: Arquitetura que suporta crescimento sem reescritas
- **Testabilidade**: 100% das camadas testáveis com mocks
- **Manutenibilidade**: Código limpo, documentado e padronizado
- **Flexibilidade**: Troca de tecnologias sem impacto nas regras de negócio

---

## 2. Arquitetura

### 2.1 Clean Architecture

```
         ┌─────────────────────────────────────┐
         │           Presentation              │  ← Controllers, Routes
         │         (Frameworks/UI)             │
         ├─────────────────────────────────────┤
         │           Application               │  ← Services, DTOs, Validators
         │         (Use Cases)                 │
         ├─────────────────────────────────────┤
         │            Domain                   │  ← Entities, Value Objects
         │      (Business Rules)               │
         ├─────────────────────────────────────┤
         │         Infrastructure              │  ← Repositories, Cache, Queue
         │      (Frameworks/Drivers)           │
         └─────────────────────────────────────┘
```

**Regra de dependência**: As camadas internas NÃO conhecem as externas.

### 2.2 Hexagonal Architecture (Ports & Adapters)

| Port (Interface) | Adapter (Implementação) | Futuro                       |
| ---------------- | ----------------------- | ---------------------------- |
| `IDatabase`      | —                       | PostgreSQL, MongoDB          |
| `ICache`         | `MemoryCache`           | Redis                        |
| `IQueue`         | `MemoryQueue`           | RabbitMQ, Kafka, BullMQ, SQS |
| `IEventBus`      | `MemoryEventBus`        | RabbitMQ, Kafka              |
| `IStorage`       | `MemoryStorage`         | AWS S3, MinIO, Cloudinary    |
| `ITokenService`  | `JwtTokenService`       | —                            |
| `IHasher`        | `BcryptHasher`          | —                            |

### 2.3 Fluxo de uma Requisição

```
HTTP Request
    ↓
Request ID / Correlation ID
    ↓
Request Logger
    ↓
Router (src/routes/index.js)
    ↓
Module Routes (src/modules/*/routes/*.js)
    ↓
Controller (recebe Request)
    ↓
Service (executa regras de negócio)
    ↓
Repository (persistência)
    ↓
Mapper (converte Entity → DTO)
    ↓
Controller (retorna Response padronizada)
    ↓
HTTP Response
```

---

## 3. Estrutura de Pastas

```
backend-boilerplate/
├── src/
│   ├── app.js                    # Configuração Express (sem listen)
│   ├── server.js                 # Entry point + graceful shutdown
│   │
│   ├── config/
│   │   └── env.js               # Variáveis de ambiente validadas com Zod
│   │
│   ├── core/                     # NÚCLEO — Regras universais
│   │   ├── errors/              # Erros customizados (AppError, ValidationError, etc.)
│   │   ├── middleware/          # Middlewares globais (asyncHandler, requestId, errorHandler)
│   │   ├── interfaces/          # Contratos abstratos (IDatabase, IRepository, ICache, etc.)
│   │   ├── contracts/           # Contratos de serviços
│   │   ├── logger/              # Interface ILogger + PinoLogger + requestLogger
│   │   ├── response/            # Padronização de respostas (createSuccessResponse, createErrorResponse)
│   │   ├── validation/          # Validação genérica com Zod
│   │   ├── events/              # Event bus abstrato
│   │   ├── utils/               # Utilitários genéricos
│   │   └── constants/           # Constantes globais (HTTP_STATUS, ERROR_CODES)
│   │
│   ├── infra/                    # INFRAESTRUTURA — Adaptadores
│   │   ├── database/            # Implementações de banco (preparado)
│   │   ├── cache/               # MemoryCache (preparado para Redis)
│   │   ├── queue/               # MemoryEventBus, MemoryQueue (preparado para RabbitMQ/Kafka)
│   │   ├── mail/                # Abstração de email (preparado)
│   │   ├── storage/             # MemoryStorage (preparado para S3/MinIO/Cloudinary)
│   │   ├── http/                # Swagger, HealthCheckService, Metrics
│   │   └── security/            # JWT, Hash, Auth/Roles/Permission middlewares
│   │
│   ├── modules/                  # MÓDULOS DE NEGÓCIO
│   │   └── health/              # Módulo de demonstração
│   │       ├── controller/      # HealthController
│   │       ├── service/         # HealthService
│   │       ├── repository/      # HealthRepository
│   │       ├── domain/          # HealthEntity
│   │       ├── routes/          # HealthRoutes
│   │       ├── validators/      # HealthValidator
│   │       ├── dto/             # HealthDto
│   │       ├── mapper/          # HealthMapper
│   │       ├── events/          # HealthEvents
│   │       ├── middleware/      # Middlewares específicos
│   │       └── index.js         # Exportações públicas do módulo
│   │
│   ├── shared/                   # CÓDIGO COMPARTILHADO
│   │   ├── helpers/             # Helpers reutilizáveis
│   │   ├── dto/                 # DTOs compartilhados
│   │   ├── enums/               # Enums (UserRole, UserStatus, HttpMethod)
│   │   ├── schemas/             # Schemas Zod compartilhados
│   │   ├── validators/          # Validadores genéricos
│   │   ├── mappers/             # Mappers genéricos
│   │   └── types/               # Tipos JSDoc
│   │
│   └── routes/
│       └── index.js             # Router principal (agrega todos os módulos)
│
├── tests/
│   ├── unit/                    # Testes unitários
│   ├── integration/             # Testes de integração
│   ├── e2e/                     # Testes end-to-end
│   ├── mocks/                   # Mocks reutilizáveis
│   ├── factories/               # Factories de dados de teste
│   └── helpers/                 # Helpers de teste
│
├── docs/
│   ├── postman-collection.json  # Collection Postman
│   └── insomnia-collection.json # Collection Insomnia
│
├── scripts/
│   └── generate-module.js       # CLI para gerar novos módulos
│
├── docker-compose.yml
├── Dockerfile
├── package.json
├── vitest.config.js
├── eslint.config.js
├── commitlint.config.js
├── .prettierrc
├── .editorconfig
├── .env / .env.example
└── README.md
```

---

## 4. Stack Tecnológica

| Categoria     | Tecnologia                                                           | Justificativa                                  |
| ------------- | -------------------------------------------------------------------- | ---------------------------------------------- |
| **Runtime**   | Node.js 20+ LTS                                                      | Performance, ES Modules, APIs modernas         |
| **Linguagem** | JavaScript (ES Modules)                                              | Nativo, sem build step                         |
| **Framework** | Express 4                                                            | Maduro, ecosystem vasto, middleware-rich       |
| **Validação** | Zod                                                                  | Type inference, composição, mensagens claras   |
| **Logs**      | Pino                                                                 | Mais rápido do ecossistema, structured logging |
| **Testes**    | Vitest + Supertest                                                   | Rápido, compatível com Jest, ESM nativo        |
| **Qualidade** | ESLint 9 (Flat Config) + Prettier + Husky + lint-staged + Commitlint | Padronização absoluta                          |
| **Container** | Docker + Docker Compose                                              | Ambientes reproduzíveis                        |
| **Docs**      | Swagger/OpenAPI                                                      | Documentação automática via JSDoc              |

---

## 5. Configuração e Instalação

### 5.1 Requisitos

- Node.js >= 20.0.0
- npm >= 10.0.0
- Docker (opcional)

### 5.2 Instalação

```bash
# Clonar/descompactar o projeto
cd backend-boilerplate

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite .env conforme necessário

# Iniciar em desenvolvimento
npm run dev
```

### 5.3 Scripts Disponíveis

| Script                           | Descrição                               |
| -------------------------------- | --------------------------------------- |
| `npm start`                      | Inicia em produção                      |
| `npm run dev`                    | Inicia com hot reload (Node.js --watch) |
| `npm test`                       | Executa todos os testes                 |
| `npm run test:watch`             | Modo watch dos testes                   |
| `npm run test:coverage`          | Testes com relatório de cobertura       |
| `npm run lint`                   | Verifica erros de lint                  |
| `npm run lint:fix`               | Corrige erros de lint automaticamente   |
| `npm run format`                 | Formata código com Prettier             |
| `npm run docker:up`              | Inicia containers Docker                |
| `npm run docker:down`            | Para containers Docker                  |
| `npm run generate:module <nome>` | Gera novo módulo automaticamente        |

---

## 6. Decisões Arquiteturais por Sprint

### Sprint 1 — Estrutura Inicial

**Decisão**: Separar `app.js` de `server.js`.

- **Vantagens**: Testes de integração sem iniciar servidor, injeção de dependências, reutilização em diferentes ambientes.
- **Desvantagens**: Um arquivo a mais (aceitável).

**Decisão**: ESLint 9 Flat Config em vez de `.eslintrc`.

- **Vantagens**: Configuração em JavaScript puro, suporte nativo a ESM, mais flexível.
- **Desvantagens**: Curva de aprendizado inicial.

### Sprint 2 — Infraestrutura da API

**Decisão**: `asyncHandler` wrapper para controllers async.

- **Vantagens**: Elimina try/catch repetitivo, código mais limpo, DRY.
- **Desvantagens**: Stack trace ligeiramente diferente (aceitável).

**Decisão**: Request ID + Correlation ID em cada requisição.

- **Vantagens**: Rastreabilidade completa, debug distribuído, observabilidade.
- **Desvantagens**: Overhead mínimo de UUID por requisição.

### Sprint 3 — Arquitetura dos Módulos

**Decisão**: Cada módulo possui 10 pastas fixas.

- **Vantagens**: Consistência absoluta, onboarding rápido, CLI generator funciona perfeitamente.
- **Desvantagens**: Pode parecer verboso para módulos simples (mitigado pela CLI).

### Sprint 4 — Repository Pattern

**Decisão**: Interfaces abstratas para Database, Repository e UnitOfWork.

- **Vantagens**: Troca de banco sem alterar regras de negócio, testes com mocks fáceis.
- **Desvantagens**: Boilerplate adicional (compensado pela CLI).

### Sprint 5 — Autenticação

**Decisão**: JWT manual (crypto nativo) em vez de biblioteca `jsonwebtoken`.

- **Vantagens**: Zero dependências adicionais, controle total do algoritmo.
- **Desvantagens**: Manutenção do código de crypto (mitigado por testes extensivos).

**Decisão**: API Key como alternativa ao JWT para serviços internos.

- **Vantagens**: Simples, stateless, ideal para microserviços.
- **Desvantagens**: Menos flexível que OAuth (preparado para extensão).

### Sprint 6 — Logs

**Decisão**: Pino em vez de Winston/Bunyan.

- **Vantagens**: Performance superior (benchmarks consistentes), structured logging nativo, ecosystem maduro.
- **Desvantagens**: API ligeiramente diferente (mitigada pela interface ILogger).

### Sprint 7 — Eventos

**Decisão**: Implementação em memória com interfaces preparadas.

- **Vantagens**: Funciona imediatamente, troca transparente para RabbitMQ/Kafka.
- **Desvantagens**: Perde mensagens em restart (esperado em dev).

### Sprint 8 — Storage

**Decisão**: MemoryStorage para desenvolvimento.

- **Vantagens**: Testes rápidos, sem credenciais AWS em dev.
- **Desvantagens**: Não persiste entre restarts.

### Sprint 9 — Testes

**Decisão**: Vitest em vez de Jest.

- **Vantagens**: Rápido, ESM nativo, API compatível com Jest, cobertura integrada.
- **Desvantagens**: Menos plugins que Jest (ecosystem crescendo rapidamente).

### Sprint 10 — Observabilidade

**Decisão**: Health Check Service separado do módulo Health.

- **Vantagens**: Checks extensíveis (DB, cache, filas), formato compatível com Kubernetes.
- **Desvantagens**: Duplicação mínima de código (aceitável).

### Sprint 11 — Documentação

**Decisão**: Swagger via JSDoc comments (`@openapi`).

- **Vantagens**: Documentação vive junto ao código, sempre atualizada.
- **Desvantagens**: Comments poluem o código (mitigado por manter minimalista).

### Sprint 12 — CLI Generator

**Decisão**: Script Node.js puro em vez de ferramenta externa (Plop, Hygen).

- **Vantagens**: Zero dependências adicionais, total controle do template.
- **Desvantagens**: Manutenção do script (simples, ~200 linhas).

---

## 7. Padrões e Convenções

### 7.1 Regras Obrigatórias

| Regra            | Descrição                                            |
| ---------------- | ---------------------------------------------------- |
| **Controllers**  | Recebem Request → Chamam Service → Retornam Response |
| **Services**     | Contêm TODA a lógica de negócio                      |
| **Repositories** | TODA persistência fica aqui                          |
| **Controllers**  | NUNCA acessam banco                                  |
| **Repositories** | NUNCA conhecem Express                               |
| **Services**     | NUNCA conhecem Express                               |

### 7.2 Nomenclatura

| Tipo       | Padrão                   | Exemplo                                   |
| ---------- | ------------------------ | ----------------------------------------- |
| Interfaces | Prefixo `I` + PascalCase | `IRepository`, `ICache`                   |
| Classes    | PascalCase               | `HealthService`, `PinoLogger`             |
| Funções    | camelCase                | `createSuccessResponse`, `validateSchema` |
| Constantes | UPPER_SNAKE_CASE         | `HTTP_STATUS`, `ERROR_CODES`              |
| Arquivos   | PascalCase para classes  | `HealthService.js`                        |
| Diretórios | kebab-case               | `health-check`, `user-profile`            |

### 7.3 Commits

Segue **Conventional Commits** validado pelo Commitlint:

```
feat: adiciona módulo de usuários
fix: corrige validação de email
docs: atualiza README
refactor: simplifica repository pattern
test: adiciona testes do módulo auth
```

---

## 8. Módulos

### 8.1 Módulo Health (Demonstração)

O módulo `health` demonstra a arquitetura completa em ação.

#### Endpoints

| Método | Rota             | Descrição           |
| ------ | ---------------- | ------------------- |
| GET    | `/api/v1/health` | Health check da API |

#### Resposta

```json
{
    "success": true,
    "message": "API is healthy",
    "data": {
        "status": "healthy",
        "timestamp": "2024-07-14T12:00:00.000Z",
        "uptime": "0d 1h 30m 45s",
        "version": "1.0.0",
        "environment": "development"
    },
    "timestamp": "2024-07-14T12:00:00.000Z"
}
```

#### Fluxo Interno

```
GET /health
  ↓
HealthRoutes → HealthController.check()
  ↓
HealthService.checkHealth()
  ↓
HealthRepository.getSystemHealth()
  ↓
HealthMapper.toHealthEntity(raw) → HealthEntity
  ↓
HealthMapper.toHealthResponseDto(entity) → HealthResponseDto
  ↓
ApiResponse.createSuccessResponse(data, message)
  ↓
JSON Response
```

### 8.2 Criando Novos Módulos

```bash
# Gera estrutura completa
npm run generate:module user

# Resultado:
# src/modules/user/
# ├── controller/UserController.js
# ├── service/UserService.js
# ├── repository/UserRepository.js
# ├── domain/UserEntity.js
# ├── routes/UserRoutes.js
# ├── validators/UserValidator.js
# ├── dto/UserDto.js
# ├── mapper/UserMapper.js
# ├── events/UserEvents.js
# ├── middleware/index.js
# └── index.js
```

---

## 9. Testes

### 9.1 Estrutura

```
tests/
├── unit/           # Testes isolados (mocks)
├── integration/    # Testes de integração (app completo)
├── e2e/            # Testes end-to-end (fluxos completos)
├── mocks/          # Mocks reutilizáveis
├── factories/      # Factories de dados
└── helpers/        # Helpers de teste
```

### 9.2 Executando

```bash
npm test              # Todos os testes
npm run test:watch    # Modo watch
npm run test:coverage # Com cobertura
```

### 9.3 Cobertura Mínima Esperada

| Camada       | Cobertura |
| ------------ | --------- |
| Domain       | 100%      |
| Services     | 100%      |
| Repositories | 100%      |
| Controllers  | 100%      |
| Mappers      | 100%      |
| Middlewares  | 100%      |

---

## 10. Observabilidade

### 10.1 Logs

Todos os logs seguem formato JSON estruturado:

```json
{
    "level": 30,
    "time": 1720958400000,
    "pid": 12345,
    "env": "development",
    "requestId": "uuid-v4",
    "correlationId": "uuid-v4",
    "method": "GET",
    "path": "/api/v1/health",
    "statusCode": 200,
    "durationMs": 12.34,
    "msg": "HTTP request"
}
```

### 10.2 Métricas

Métricas coletadas automaticamente:

- Total de requisições
- Total de erros
- Tempo médio de resposta
- Uso de memória
- Uptime

### 10.3 Health Checks

| Endpoint             | Tipo      | Descrição                            |
| -------------------- | --------- | ------------------------------------ |
| `GET /api/v1/health` | Liveness  | API está viva                        |
| `GET /api/v1/health` | Readiness | API está pronta para receber tráfego |

**Preparado para**: Prometheus, Grafana, Datadog.

---

## 11. Segurança

### 11.1 Camadas de Segurança

| Camada      | Implementação               |
| ----------- | --------------------------- |
| Headers     | Helmet                      |
| CORS        | cors                        |
| Auth        | JWT + API Key               |
| Roles       | roleMiddleware              |
| Permissions | permissionMiddleware        |
| Hash        | crypto.scrypt (PBKDF2-like) |
| Input       | Zod validation              |

### 11.2 Headers de Segurança

- `X-Request-Id`: Rastreamento
- `X-Correlation-Id`: Rastreamento distribuído
- Helmet configura: HSTS, CSP, X-Frame-Options, etc.

---

## 12. CLI Generator

### 12.1 Uso

```bash
node scripts/generate-module.js <nome-do-modulo>
```

### 12.2 O que é gerado

Para cada módulo, a CLI cria:

1. **Domain**: Entidade de domínio
2. **DTO**: Schemas Zod + Response DTO
3. **Validator**: Funções de validação
4. **Mapper**: Conversão Entity ↔ DTO
5. **Repository**: Implementação do IRepository
6. **Service**: Lógica de negócio com DI
7. **Controller**: CRUD completo com asyncHandler
8. **Routes**: Rotas RESTful
9. **Events**: Eventos do domínio
10. **Middleware**: Placeholder para middlewares específicos

### 12.3 Após gerar

```javascript
// src/routes/index.js
import { userRoutes } from "../modules/user/routes/UserRoutes.js";

router.use("/users", userRoutes);
```

---

## 13. Docker

### 13.1 Multi-stage Build

| Stage          | Propósito                               |
| -------------- | --------------------------------------- |
| `dependencies` | Instala apenas dependências de produção |
| `development`  | Ambiente de dev com hot reload          |
| `production`   | Imagem otimizada, usuário não-root      |

### 13.2 Comandos

```bash
# Build
npm run docker:build

# Iniciar
npm run docker:up

# Parar
npm run docker:down
```

### 13.3 Health Check no Docker

```yaml
healthcheck:
    test: ["CMD", "wget", "--quiet", "--tries=1", "--spider", "http://localhost:3000/api/v1/health"]
    interval: 30s
    timeout: 10s
    retries: 3
```

---

## 14. Referência de API

### 14.1 Documentação Swagger

Acesse: `http://localhost:3000/api/v1/docs`

### 14.2 Health Check

```bash
curl http://localhost:3000/api/v1/health
```

### 14.3 Headers Obrigatórios

| Header             | Valor          | Quando                            |
| ------------------ | -------------- | --------------------------------- |
| `Authorization`    | `Bearer <jwt>` | Rotas protegidas                  |
| `x-api-key`        | `<api-key>`    | Rotas com API Key                 |
| `x-request-id`     | `<uuid>`       | Opcional (gerado automaticamente) |
| `x-correlation-id` | `<uuid>`       | Opcional (para tracing)           |

### 14.4 Respostas Padronizadas

**Sucesso (200-299):**

```json
{
  "success": true,
  "message": "...",
  "data": { ... },
  "meta": { ... },
  "timestamp": "2024-07-14T12:00:00.000Z"
}
```

**Erro (400-599):**

```json
{
  "success": false,
  "message": "...",
  "code": "ERROR_CODE",
  "details": { ... },
  "timestamp": "2024-07-14T12:00:00.000Z"
}
```

---

## 15. Roadmap

### Próximos Passos

| Prioridade | Feature                     | Complexidade |
| ---------- | --------------------------- | ------------ |
| Alta       | Integração Prisma/Sequelize | Média        |
| Alta       | Redis Cache Adapter         | Baixa        |
| Média      | RabbitMQ EventBus Adapter   | Média        |
| Média      | AWS S3 Storage Adapter      | Baixa        |
| Média      | BullMQ Queue Adapter        | Média        |
| Baixa      | OAuth2 / OpenID Connect     | Alta         |
| Baixa      | Prometheus Metrics Endpoint | Baixa        |
| Baixa      | Rate Limiting               | Baixa        |
| Baixa      | API Versioning Strategy     | Média        |

---

## Referências

- [Clean Architecture — Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Hexagonal Architecture — Alistair Cockburn](https://alistair.cockburn.us/hexagonal-architecture/)
- [Domain-Driven Design — Eric Evans](https://domainlanguage.com/ddd/)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Zod Documentation](https://zod.dev/)
- [Pino Logger](https://getpino.io/)
- [Vitest](https://vitest.dev/)

---

> **Autor**: Silvanei Martins </br >
> **Versão**: 1.0.65 </br >
> **Última atualização**: 14-07-2026

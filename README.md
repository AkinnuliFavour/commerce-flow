# CommerceFlow

CommerceFlow is a high-performance, modular commerce orchestration and automation platform designed to resemble a lightweight combination of Shopify Flow, Klaviyo, Gorgias, and ShipStation.

## Architecture Overview

CommerceFlow is organized as a monorepo consisting of microservices and shared packages:

- **Apps**:
  - `gateway`: Fastify API Gateway with request routing, authentication verification, and rate-limiting.
  - `auth-service`: Authentication, user registration, sessions, and multi-tenant merchant management.
  - `shopify-service`: Shopify OAuth flow, webhooks ingestion, and GraphQL Admin API client integration.
- **Packages**:
  - `config`: Shared port allocations, API versions, and service endpoints.
  - `database`: Shared database package wrapping the Prisma Client.
  - `env`: Strict Zod schema schema validations for environment variables.
  - `logger`: Structured logging wrapper using Pino.
  - `rabbitmq`: RabbitMQ pub/sub message broker client using amqplib.
  - `redis`: Shared caching and pub/sub helper wrapping ioredis.
  - `shared`: Common utilities and helper functions.
  - `types`: Global TypeScript types and interfaces.
  - `tsconfig`: Standard base TSConfig configurations.
  - `eslint-config`: Shared linting rules.

## Getting Started

### Prerequisites

- Node.js >= 18
- pnpm >= 9
- Docker & Docker Compose

### Local Development

1. **Clone and Install Dependencies**:
   ```bash
   pnpm install
   ```

2. **Start Infrastructure Services**:
   ```bash
   docker-compose up -d
   ```

3. **Database Migration and Generation**:
   ```bash
   pnpm run db:migrate
   pnpm run db:generate
   pnpm run db:seed
   ```

4. **Start Development Servers**:
   ```bash
   pnpm run dev
   ```

Refer to the documents in `docs/` for specific service information, API specifications, and architectural diagrams.

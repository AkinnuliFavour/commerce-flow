# Services Directory

Detailed reference outlining port configurations and dependencies for each service.

| Service Name | Port | Description | Core Dependencies |
| :--- | :--- | :--- | :--- |
| `gateway` | `3000` | API Gateway proxying routes, rate-limiting requests. | `fastify`, `@fastify/http-proxy` |
| `auth-service` | `3001` | Merchant registration, token generation, identity verification. | `bcryptjs`, `jsonwebtoken` |
| `shopify-service` | `3002` | OAuth callback redirection, GraphQL client queries, Webhook parsing. | `@shopify/shopify-api`, `amqplib` |

## Core Shared Packages

- `@commerceflow/config`: Shared ports, hosts, and queue names constants.
- `@commerceflow/database`: Exported Prisma Client instance with integrated Pino logs.
- `@commerceflow/env`: Environment variables validator parsing objects using Zod schemas.
- `@commerceflow/logger`: Structured microservice logs wrapper using Pino.
- `@commerceflow/rabbitmq`: RabbitMQ Topic Exchange producer & subscriber wrapper.
- `@commerceflow/redis`: Redis client pool manager utilizing ioredis.

# Architecture Documentation

CommerceFlow is structured as an enterprise-grade monorepo containing Fastify microservices, common workspace packages, and storage adapters.

## Microservices Topology

```mermaid
graph TD
    Client[React Native / Next.js] -->|HTTP Requests| Gateway[Fastify API Gateway :3000]
    
    Gateway -->|HTTP Proxy| Auth[Auth Service :3001]
    Gateway -->|HTTP Proxy| Shopify[Shopify Service :3002]
    
    Shopify -->|Webhooks / Events| RabbitMQ[RabbitMQ Message Broker :5672]
    Shopify -->|Cache Stores| Redis[Redis Caching :6379]
    Shopify -->|Queries / Seed| Postgres[(PostgreSQL Database :5432)]
    
    Auth -->|Credentials| Postgres
```

## System Components

1. **API Gateway (`apps/gateway`)**:
   - Single entry point routing requests to downstream microservices using `@fastify/http-proxy`.
   - Centralizes rate-limiting, CORS, and request hook tracing.

2. **Authentication Microservice (`apps/auth-service`)**:
   - Manages user and merchant accounts, handles hashing password verification using `bcryptjs`, and compiles stateless JWTs.

3. **Shopify Integration Service (`apps/shopify-service`)**:
   - Drives OAuth redirects, processes Shopify Webhook notifications, and interfaces with the Admin GraphQL endpoint.

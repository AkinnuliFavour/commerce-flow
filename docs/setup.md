# Local Environment Setup Guide

Follow this guide to provision development resources, configure workspace packages, and launch local servers.

## Prerequisites

- Node.js >= 18
- pnpm >= 9
- Docker & Docker Compose

## Step-by-Step Installation

1. **Install workspace dependencies**:
   ```bash
   pnpm install
   ```

2. **Boot development containers**:
   ```bash
   docker-compose up -d
   ```
   This initializes:
   - PostgreSQL on port `5432`
   - Redis on port `6379`
   - RabbitMQ on port `5672` (Console UI on `15672`)
   - Meilisearch on port `7700`

3. **Configure environment variables**:
   Create a `.env` file at the root:
   ```env
   NODE_ENV=development
   DATABASE_URL=postgresql://postgres:postgrespassword@localhost:5432/commerceflow?schema=public
   REDIS_HOST=localhost
   REDIS_PORT=6379
   RABBITMQ_URL=amqp://guest:guestpassword@localhost:5672
   JWT_SECRET=supersecretjwtsecretkeychangeinproduction
   SHOPIFY_API_KEY=mock_api_key
   SHOPIFY_API_SECRET=mock_secret_key
   SHOPIFY_SCOPES=read_products,write_products
   SHOPIFY_APP_HOST=localhost:3002
   ```

4. **Initialize DB Schemas & Seed Data**:
   ```bash
   pnpm run db:generate
   pnpm run db:migrate
   pnpm run db:seed
   ```

5. **Start Dev Servers**:
   ```bash
   pnpm run dev
   ```

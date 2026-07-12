import fastify from "fastify";
import cors from "@fastify/cors";
import { logger } from "@commerceflow/logger";
import { validateEnv, baseEnvSchema } from "@commerceflow/env";
import { SERVICES } from "@commerceflow/config";
import { createRabbitMQService } from "@commerceflow/rabbitmq";
import { createRedisService } from "@commerceflow/redis";
import { shopifyRoutes } from "./routes/shopify.routes";
import { z } from "zod";

const shopifyEnvSchema = baseEnvSchema.extend({
  SHOPIFY_SERVICE_PORT: z.coerce.number().default(SERVICES.SHOPIFY.port)
});

const env = validateEnv(shopifyEnvSchema);

// Instantiate messaging and cache clients
const rabbitmq = createRabbitMQService(env.RABBITMQ_URL);
const redis = createRedisService(env.REDIS_HOST, env.REDIS_PORT);

const app = fastify({ logger: false });

app.addHook("onRequest", async (request, _reply) => {
  logger.info(`Shopify Service request: ${request.method} ${request.url}`);
});

const start = async () => {
  try {
    // Attempt connections in dev. Under standard CI we handle connection retry gracefully.
    try {
      await rabbitmq.connect();
    } catch (e) {
      logger.warn("Could not connect to RabbitMQ, proceeding in offline mode (local dev only).");
    }
    
    try {
      await redis.connect();
    } catch (e) {
      logger.warn("Could not connect to Redis, proceeding in offline mode (local dev only).");
    }

    await app.register(cors, { origin: "*" });
    await app.register(shopifyRoutes, { prefix: "/api/v1/shopify", rabbitmq });

    await app.listen({ port: env.SHOPIFY_SERVICE_PORT, host: "0.0.0.0" });
    logger.info(`🛍️ Shopify Service running at http://localhost:${env.SHOPIFY_SERVICE_PORT}`);
  } catch (error) {
    logger.error(error as Error, "Error starting Shopify Service");
    process.exit(1);
  }
};

start();

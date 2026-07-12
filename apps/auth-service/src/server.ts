import fastify from "fastify";
import cors from "@fastify/cors";
import { logger } from "@commerceflow/logger";
import { validateEnv, baseEnvSchema } from "@commerceflow/env";
import { SERVICES } from "@commerceflow/config";
import { TokenService } from "./modules/jwt";
import { authRoutes } from "./routes/auth.routes";
import { z } from "zod";

const authEnvSchema = baseEnvSchema.extend({
  AUTH_SERVICE_PORT: z.coerce.number().default(SERVICES.AUTH.port)
});

const env = validateEnv(authEnvSchema);
const tokenService = new TokenService(env.JWT_SECRET);

const app = fastify({ logger: false });

app.addHook("onRequest", async (request, _reply) => {
  logger.info(`Auth Service request: ${request.method} ${request.url}`);
});

const start = async () => {
  try {
    await app.register(cors, { origin: "*" });
    await app.register(authRoutes, { prefix: "/api/v1/auth", tokenService });

    await app.listen({ port: env.AUTH_SERVICE_PORT, host: "0.0.0.0" });
    logger.info(`🔑 Auth Service running at http://localhost:${env.AUTH_SERVICE_PORT}`);
  } catch (error) {
    logger.error(error as Error, "Error starting Auth Service");
    process.exit(1);
  }
};

start();

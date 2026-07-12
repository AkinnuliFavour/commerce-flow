import { buildApp } from "./app";
import { logger } from "@commerceflow/logger";
import { validateEnv, baseEnvSchema } from "@commerceflow/env";
import { SERVICES } from "@commerceflow/config";
import { z } from "zod";

const gatewayEnvSchema = baseEnvSchema.extend({
  GATEWAY_PORT: z.coerce.number().default(SERVICES.GATEWAY.port)
});

const env = validateEnv(gatewayEnvSchema);

const start = async () => {
  try {
    const app = await buildApp();
    await app.listen({ port: env.GATEWAY_PORT, host: "0.0.0.0" });
    logger.info(`🚀 Gateway running at http://localhost:${env.GATEWAY_PORT}`);
  } catch (error) {
    logger.error(error as Error, "Error starting Gateway server");
    process.exit(1);
  }
};

start();

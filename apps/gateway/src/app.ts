import fastify from "fastify";
import { logger } from "@commerceflow/logger";
import { registerPlugins } from "./plugins";
import { healthRoutes } from "./health";
import { setupProxies } from "./proxy";

export const buildApp = async () => {
  const app = fastify({
    logger: false
  });

  app.addHook("onRequest", async (request, _reply) => {
    logger.info(`Incoming Request: ${request.method} ${request.url}`);
  });

  app.addHook("onResponse", async (request, reply) => {
    logger.info(`Outgoing Response: ${request.method} ${request.url} | Status: ${reply.statusCode}`);
  });

  await registerPlugins(app);
  await app.register(healthRoutes);
  await setupProxies(app);

  return app;
};

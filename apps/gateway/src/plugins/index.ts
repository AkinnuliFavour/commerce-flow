import { FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import rateLimit from "@fastify/rate-limit";

export async function registerPlugins(fastify: FastifyInstance) {
  await fastify.register(cors, {
    origin: "*"
  });

  await fastify.register(rateLimit, {
    max: 100,
    timeWindow: "1 minute"
  });
}

import { FastifyInstance } from "fastify";
import httpProxy from "@fastify/http-proxy";
import { SERVICES } from "@commerceflow/config";

export async function setupProxies(fastify: FastifyInstance) {
  // Route /api/v1/auth requests to the Authentication microservice
  fastify.register(httpProxy, {
    upstream: `http://localhost:${SERVICES.AUTH.port}`,
    prefix: "/api/v1/auth",
    rewritePrefix: "/api/v1/auth"
  });

  // Route /api/v1/shopify requests to the Shopify microservice
  fastify.register(httpProxy, {
    upstream: `http://localhost:${SERVICES.SHOPIFY.port}`,
    prefix: "/api/v1/shopify",
    rewritePrefix: "/api/v1/shopify"
  });
}

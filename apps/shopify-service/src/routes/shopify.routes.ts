import { FastifyInstance } from "fastify";
import { beginAuth, authCallback } from "../oauth/oauth.controller";
import { WebhookHandler } from "../webhooks/webhooks.handler";
import { ShopifyGraphQLClient } from "../graphql/shopify-graphql.client";
import { prisma } from "@commerceflow/database";
import { RabbitMQService } from "@commerceflow/rabbitmq";

export async function shopifyRoutes(fastify: FastifyInstance, options: { rabbitmq: RabbitMQService }) {
  const webhookHandler = new WebhookHandler(options.rabbitmq);

  fastify.get("/auth", beginAuth);
  fastify.get("/auth/callback", authCallback);

  fastify.post("/webhooks", async (request, reply) => {
    return webhookHandler.handleWebhook(request, reply);
  });

  fastify.get("/products", async (request, reply) => {
    const { shop } = request.query as { shop: string };
    if (!shop) {
      return reply.status(400).send({ error: "Missing shop query parameter" });
    }

    const merchant = await prisma.merchant.findUnique({
      where: { shopifyStoreUrl: shop }
    });

    if (!merchant || !merchant.shopifyAccessToken) {
      return reply.status(401).send({ error: "Shop is not authenticated" });
    }

    const gqlClient = new ShopifyGraphQLClient(shop, merchant.shopifyAccessToken);

    const query = `
      query {
        products(first: 10) {
          edges {
            node {
              id
              title
              handle
              status
            }
          }
        }
      }
    `;

    try {
      const data = await gqlClient.query(query);
      return reply.send({ data });
    } catch (error: any) {
      return reply.status(500).send({ error: error.message });
    }
  });

  fastify.get("/health", async (_request, reply) => {
    return reply.send({ status: "OK", service: "shopify-service" });
  });
}

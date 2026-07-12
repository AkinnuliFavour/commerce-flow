import { FastifyRequest, FastifyReply } from "fastify";
import { logger } from "@commerceflow/logger";
import { RabbitMQService } from "@commerceflow/rabbitmq";

export class WebhookHandler {
  constructor(private rabbitmq: RabbitMQService) {}

  public async handleWebhook(request: FastifyRequest, reply: FastifyReply) {
    try {
      const topic = request.headers["x-shopify-topic"] as string;
      const shopDomain = request.headers["x-shopify-shop-domain"] as string;

      if (!topic || !shopDomain) {
        return reply.status(400).send({ error: "Missing required webhook headers" });
      }

      const body = request.body as any;
      logger.info(`Received Shopify Webhook. Topic: ${topic}, Shop: ${shopDomain}`);

      // Publish to RabbitMQ exchange
      const eventPayload = {
        topic,
        shopDomain,
        payload: body,
        timestamp: new Date().toISOString()
      };

      await this.rabbitmq.publish("shopify.events", topic, eventPayload);
      logger.info(`Successfully queued webhook event "${topic}" to RabbitMQ`);

      return reply.status(200).send({ received: true });
    } catch (error) {
      logger.error(error as Error, "Error processing Shopify webhook");
      return reply.status(500).send({ error: "Webhook processing failed" });
    }
  }
}

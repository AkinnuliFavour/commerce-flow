export const SERVICES = {
  GATEWAY: {
    name: "gateway",
    port: Number(process.env.GATEWAY_PORT) || 3000
  },
  AUTH: {
    name: "auth-service",
    port: Number(process.env.AUTH_SERVICE_PORT) || 3001
  },
  SHOPIFY: {
    name: "shopify-service",
    port: Number(process.env.SHOPIFY_SERVICE_PORT) || 3002
  }
};

export const REDIS_CONFIG = {
  host: process.env.REDIS_HOST || "localhost",
  port: Number(process.env.REDIS_PORT) || 6379
};

export const RABBITMQ_CONFIG = {
  url: process.env.RABBITMQ_URL || "amqp://guest:guestpassword@localhost:5672",
  queues: {
    shopifyWebhooks: "shopify.webhooks",
    notifications: "notifications.events"
  }
};

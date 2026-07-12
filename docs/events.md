# Event-Driven Architecture Spec

CommerceFlow leverages a decoupled event structure using **RabbitMQ** for inter-service communication.

## Exchange Layout

- **Exchange Name**: `shopify.events`
- **Type**: `topic`

| Routing Key Pattern | Queue Name | Consumer | Description |
| :--- | :--- | :--- | :--- |
| `products.*` | `shopify.webhooks` | Product Sync Engine | Syncs catalog metadata to Postgres/Meilisearch. |
| `orders.*` | `shopify.webhooks` | Order Automations | Evaluates order properties for workflow runs. |

## Event Payload Formats

### Topic: `products/update`
- **Exchange**: `shopify.events`
- **Routing Key**: `products.update`
- **Payload Schema**:
  ```json
  {
    "topic": "products/update",
    "shopDomain": "store.myshopify.com",
    "payload": {
      "id": 789456123,
      "title": "Product Title",
      "handle": "product-title",
      "variants": [
        {
          "id": 123456,
          "price": "29.99",
          "sku": "SKU-ABC"
        }
      ]
    },
    "timestamp": "2026-07-12T23:55:00Z"
  }
  ```

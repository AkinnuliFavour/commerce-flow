# Database Schema Specification

CommerceFlow PostgreSQL schema is defined in `prisma/schema.prisma` and managed via Prisma.

## Entity Models

### Merchant Table
Represents a multi-tenant client organization store using CommerceFlow.

| Field | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id`, `UUID` | Unique merchant identification. |
| `name` | `String` | | Store owner display name. |
| `email` | `String` | `@unique` | Admin registration email. |
| `passwordHash` | `String` | | Hashed password string. |
| `shopifyStoreUrl` | `String?` | `@unique` | Registered shopify domain (`*.myshopify.com`). |
| `shopifyAccessToken` | `String?` | | Secret OAuth credentials. |
| `createdAt` | `DateTime` | `@default(now)` | Record creation timestamp. |

### Integration Table
Stores API tokens and state configs for connected apps.

| Field | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | `String` | `@id`, `UUID` | Unique integration key. |
| `merchantId` | `String` | `FK` | Links to the parent `Merchant`. |
| `provider` | `String` | | Integration name (`shopify`, `klaviyo`, etc.). |
| `credentials` | `Json` | | API keys and tokens storage. |
| `status` | `String` | `active` | Active/Inactive state toggles. |

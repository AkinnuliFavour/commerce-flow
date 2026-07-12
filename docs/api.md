# API Endpoints Specification

Public APIs routed through the Gateway (Port 3000).

## Authentication endpoints

### Sign Up Merchant
- **Route**: `POST /api/v1/auth/signup`
- **Request Body**:
  ```json
  {
    "name": "Acme Store",
    "email": "acme@example.com",
    "password": "securepassword",
    "shopifyStoreUrl": "acme-test.myshopify.com"
  }
  ```
- **Response** `201 Created`:
  ```json
  {
    "merchant": { "id": "uuid", "name": "Acme Store", "email": "acme@example.com" },
    "token": "jwt-token-string"
  }
  ```

### Login Merchant
- **Route**: `POST /api/v1/auth/login`
- **Request Body**:
  ```json
  {
    "email": "acme@example.com",
    "password": "securepassword"
  }
  ```
- **Response** `200 OK`:
  ```json
  {
    "merchant": { "id": "uuid", "name": "Acme Store", "email": "acme@example.com" },
    "token": "jwt-token-string"
  }
  ```

---

## Shopify Integration endpoints

### Initiate OAuth
- **Route**: `GET /api/v1/shopify/auth?shop=my-store.myshopify.com`
- **Response**: `302 Found` (Redirects user to Shopify login screen)

### Ingest Shopify Webhook
- **Route**: `POST /api/v1/shopify/webhooks`
- **Request Headers**:
  - `X-Shopify-Topic`: `products/update`
  - `X-Shopify-Shop-Domain`: `my-store.myshopify.com`
- **Response** `200 OK`:
  ```json
  { "received": true }
  ```

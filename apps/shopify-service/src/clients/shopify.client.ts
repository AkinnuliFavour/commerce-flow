import "@shopify/shopify-api/adapters/node";
import { shopifyApi, LATEST_API_VERSION } from "@shopify/shopify-api";

export const shopify = shopifyApi({
  apiKey: process.env.SHOPIFY_API_KEY || "mock_api_key",
  apiSecretKey: process.env.SHOPIFY_API_SECRET || "mock_secret_key",
  scopes: (process.env.SHOPIFY_SCOPES || "read_products,write_products,read_orders,write_orders,read_inventory,write_inventory").split(","),
  hostName: (process.env.SHOPIFY_APP_HOST || "localhost:3002").replace(/^https?:\/\//, ""),
  apiVersion: LATEST_API_VERSION,
  isEmbeddedApp: true
});

import { Session } from "@shopify/shopify-api";
import { shopify } from "../clients/shopify.client";
import { logger } from "@commerceflow/logger";

export class ShopifyGraphQLClient {
  constructor(private shopDomain: string, private accessToken: string) {}

  public async query(graphqlQuery: string, variables: Record<string, any> = {}) {
    try {
      const session = new Session({
        id: `session_${this.shopDomain}`,
        shop: this.shopDomain,
        accessToken: this.accessToken,
        state: "",
        isOnline: false
      });

      const client = new shopify.clients.Graphql({ session });

      const response = await client.request(graphqlQuery, { variables });
      return response;
    } catch (error) {
      logger.error(error as Error, `Shopify GraphQL API error on store ${this.shopDomain}`);
      throw error;
    }
  }
}

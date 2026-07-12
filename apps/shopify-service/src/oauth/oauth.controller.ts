import { FastifyRequest, FastifyReply } from "fastify";
import { shopify } from "../clients/shopify.client";
import { prisma } from "@commerceflow/database";
import { logger } from "@commerceflow/logger";

export async function beginAuth(request: FastifyRequest, reply: FastifyReply) {
  const { shop } = request.query as { shop: string };
  if (!shop) {
    return reply.status(400).send({ error: "Missing shop parameter" });
  }

  try {
    const authUrl = await shopify.auth.begin({
      shop,
      callbackPath: "/api/v1/shopify/auth/callback",
      isOnline: false,
      rawRequest: request.raw,
      rawResponse: reply.raw
    });
    if (authUrl) {
      return reply.redirect(authUrl);
    }
  } catch (error) {
    logger.error(error as Error, "Error starting Shopify OAuth");
    return reply.status(500).send({ error: "OAuth initialization failed" });
  }
}

export async function authCallback(request: FastifyRequest, reply: FastifyReply) {
  try {
    const callbackResponse = await shopify.auth.callback({
      rawRequest: request.raw,
      rawResponse: reply.raw
    });

    const session = callbackResponse.session;
    if (!session || !session.accessToken) {
      return reply.status(400).send({ error: "Failed to retrieve Shopify session" });
    }

    // Upsert merchant record based on store URL
    await prisma.merchant.upsert({
      where: { shopifyStoreUrl: session.shop },
      update: { shopifyAccessToken: session.accessToken },
      create: {
        name: session.shop.split(".")[0],
        email: `admin@${session.shop}`,
        passwordHash: "", // Embedded apps don't use credentials password logins
        shopifyStoreUrl: session.shop,
        shopifyAccessToken: session.accessToken
      }
    });

    logger.info(`Successfully stored access token for shop: ${session.shop}`);

    const host = (request.query as any).host || "";
    // Redirect to standard embedded app view in admin dashboard
    return reply.redirect(`https://admin.shopify.com/store/${session.shop.split(".")[0]}/apps/${process.env.SHOPIFY_API_KEY}?host=${host}`);
  } catch (error) {
    logger.error(error as Error, "Error completing Shopify OAuth callback");
    return reply.status(500).send({ error: "OAuth callback processing failed" });
  }
}

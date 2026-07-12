import { prisma, Merchant } from "@commerceflow/database";

export class MerchantRepository {
  public async findByEmail(email: string): Promise<Merchant | null> {
    return prisma.merchant.findUnique({
      where: { email }
    });
  }

  public async findById(id: string): Promise<Merchant | null> {
    return prisma.merchant.findUnique({
      where: { id }
    });
  }

  public async create(data: { name: string; email: string; passwordHash: string; shopifyStoreUrl?: string }): Promise<Merchant> {
    return prisma.merchant.create({
      data
    });
  }

  public async updateShopifyToken(id: string, accessToken: string): Promise<Merchant> {
    return prisma.merchant.update({
      where: { id },
      data: { shopifyAccessToken: accessToken }
    });
  }
}

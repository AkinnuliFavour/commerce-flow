import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");
  
  const demoMerchant = await prisma.merchant.upsert({
    where: { email: "demo@commerceflow.com" },
    update: {},
    create: {
      name: "Demo Merchant",
      email: "demo@commerceflow.com",
      passwordHash: "$2b$10$wKxO9t0Q5Y6H4N.X7H7hOe4eYQv7E5uO7eY7oFv6Yv5O1O5O5O5O5", // mock hash for password123
      shopifyStoreUrl: "demo-store.myshopify.com"
    }
  });

  console.log(`✅ Seeded merchant: ${demoMerchant.name} (${demoMerchant.id})`);
}

main()
  .catch((e) => {
    console.error("❌ Error during database seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import { z } from "zod";

export const baseEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  LOG_LEVEL: z.string().default("info"),
  DATABASE_URL: z.string().url().default("postgresql://postgres:postgrespassword@localhost:5432/commerceflow?schema=public"),
  REDIS_HOST: z.string().default("localhost"),
  REDIS_PORT: z.coerce.number().default(6379),
  RABBITMQ_URL: z.string().default("amqp://guest:guestpassword@localhost:5672"),
  JWT_SECRET: z.string().default("supersecretjwtsecretkeychangeinproduction")
});

export const validateEnv = <T extends z.ZodTypeAny>(schema: T): z.infer<T> => {
  const result = schema.safeParse(process.env);
  if (!result.success) {
    console.error("❌ Invalid environment variables:", result.error.format());
    process.exit(1);
  }
  return result.data;
};

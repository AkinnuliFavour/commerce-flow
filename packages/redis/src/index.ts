import Redis from "ioredis";
import { logger } from "@commerceflow/logger";

export class RedisService {
  private client: Redis | null = null;

  constructor(private host: string, private port: number) {}

  public getClient(): Redis {
    if (!this.client) {
      this.client = new Redis({
        host: this.host,
        port: this.port,
        lazyConnect: true,
        maxRetriesPerRequest: 3
      });

      this.client.on("connect", () => {
        logger.info(`Connected to Redis at ${this.host}:${this.port}`);
      });

      this.client.on("error", (err) => {
        logger.error(err, "Redis connection error");
      });
    }
    return this.client;
  }

  public async connect(): Promise<void> {
    const client = this.getClient();
    await client.connect();
  }

  public async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.quit();
      this.client = null;
      logger.info("Disconnected from Redis");
    }
  }
}

export const createRedisService = (host: string, port: number) => {
  return new RedisService(host, port);
};

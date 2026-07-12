import amqp, { Channel } from "amqplib";
import { logger } from "@commerceflow/logger";

type ConnectionType = Awaited<ReturnType<typeof amqp.connect>>;

export class RabbitMQService {
  private connection: ConnectionType | null = null;
  private channel: Channel | null = null;

  constructor(private url: string) {}

  public async connect(): Promise<void> {
    try {
      const connection = await amqp.connect(this.url);
      const channel = await connection.createChannel();

      this.connection = connection;
      this.channel = channel;
      logger.info("Connected to RabbitMQ successfully");
      
      connection.on("error", (err) => {
        logger.error(err, "RabbitMQ connection error");
      });

      connection.on("close", () => {
        logger.warn("RabbitMQ connection closed");
      });
    } catch (error) {
      logger.error(error as Error, "Failed to connect to RabbitMQ");
      throw error;
    }
  }

  public async publish(exchange: string, routingKey: string, content: any): Promise<boolean> {
    if (!this.channel) {
      throw new Error("RabbitMQ channel is not initialized. Call connect() first.");
    }
    try {
      await this.channel.assertExchange(exchange, "topic", { durable: true });
      return this.channel.publish(
        exchange,
        routingKey,
        Buffer.from(JSON.stringify(content)),
        { persistent: true }
      );
    } catch (error) {
      logger.error(error as Error, `Failed to publish message to exchange ${exchange}`);
      throw error;
    }
  }

  public async subscribe(
    exchange: string,
    queue: string,
    routingKey: string,
    onMessage: (content: any) => Promise<void>
  ): Promise<void> {
    if (!this.channel) {
      throw new Error("RabbitMQ channel is not initialized. Call connect() first.");
    }
    try {
      await this.channel.assertExchange(exchange, "topic", { durable: true });
      await this.channel.assertQueue(queue, { durable: true });
      await this.channel.bindQueue(queue, exchange, routingKey);

      await this.channel.consume(queue, async (msg) => {
        if (msg !== null) {
          try {
            const content = JSON.parse(msg.content.toString());
            await onMessage(content);
            this.channel?.ack(msg);
          } catch (error) {
            logger.error(error as Error, `Error processing message in queue ${queue}`);
            this.channel?.nack(msg, false, true);
          }
        }
      });
      logger.info(`Subscribed to queue ${queue} on routing key ${routingKey}`);
    } catch (error) {
      logger.error(error as Error, `Failed to subscribe to queue ${queue}`);
      throw error;
    }
  }

  public async disconnect(): Promise<void> {
    try {
      if (this.channel) {
        await this.channel.close();
        this.channel = null;
      }
      if (this.connection) {
        await this.connection.close();
        this.connection = null;
      }
      logger.info("Disconnected from RabbitMQ");
    } catch (error) {
      logger.error(error as Error, "Error during RabbitMQ disconnect");
    }
  }
}

export const createRabbitMQService = (url: string) => {
  return new RabbitMQService(url);
};

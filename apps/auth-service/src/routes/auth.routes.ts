import { FastifyInstance } from "fastify";
import { AuthService } from "../services/auth.service";
import { MerchantRepository } from "../repositories/merchant.repository";
import { TokenService } from "../modules/jwt";

export async function authRoutes(fastify: FastifyInstance, options: { tokenService: TokenService }) {
  const merchantRepo = new MerchantRepository();
  const authService = new AuthService(merchantRepo, options.tokenService);

  fastify.post("/signup", async (request, reply) => {
    const { name, email, password, shopifyStoreUrl } = request.body as any;
    try {
      const result = await authService.signup({ name, email, password, shopifyStoreUrl });
      return reply.status(201).send(result);
    } catch (error: any) {
      return reply.status(400).send({ error: error.message });
    }
  });

  fastify.post("/login", async (request, reply) => {
    const { email, password } = request.body as any;
    try {
      const result = await authService.login(email, password);
      return reply.status(200).send(result);
    } catch (error: any) {
      return reply.status(401).send({ error: error.message });
    }
  });

  fastify.get("/me", async (request, reply) => {
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return reply.status(401).send({ error: "Unauthorized" });
    }
    const token = authHeader.split(" ")[1];
    const decoded = options.tokenService.verify(token);
    if (!decoded) {
      return reply.status(401).send({ error: "Invalid Token" });
    }

    const merchant = await merchantRepo.findById(decoded.id);
    if (!merchant) {
      return reply.status(404).send({ error: "Merchant not found" });
    }

    // Don't return password hash
    const { passwordHash: _, ...merchantData } = merchant;
    return reply.send({ merchant: merchantData });
  });

  fastify.get("/health", async (_request, reply) => {
    return reply.send({ status: "OK", service: "auth-service" });
  });
}

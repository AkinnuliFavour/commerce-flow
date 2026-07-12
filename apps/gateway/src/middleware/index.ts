import { FastifyRequest, FastifyReply } from "fastify";

export async function authenticateRequest(request: FastifyRequest, reply: FastifyReply) {
  const authHeader = request.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return reply.status(401).send({
      error: "Unauthorized",
      message: "Missing or invalid authorization header"
    });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return reply.status(401).send({
      error: "Unauthorized",
      message: "Token not found"
    });
  }

  // Forward token down to services
  request.headers["x-user-token"] = token;
}

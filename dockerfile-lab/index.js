const fastify = require("fastify")({
  logger: true
});

fastify.get("/", async () => {
  return { message: "Docker build version 1" };
});

fastify.listen({
  port: 3000,
  host: "0.0.0.0"
});
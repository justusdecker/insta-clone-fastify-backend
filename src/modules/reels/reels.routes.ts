import type { FastifyInstance, FastifyPluginAsync } from "fastify";
import { reelsService } from "./reels.service";
import { CreateReelsDto, Reel } from "./reels.types";

const reelsRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  const service = reelsService(fastify);

  fastify.get("/reels/grid", async (request, reply) => {
    const posts = await service.getAll();
    // Return a 200 Created status code with the contents of posts
    return reply.send(posts);
  });

};

export { reelsRoutes };
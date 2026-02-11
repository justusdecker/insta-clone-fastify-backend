import type { FastifyInstance } from "fastify";
import { CreateReelsDto } from "./reels.types";

const reelsService = (fastify: FastifyInstance) => {
  return {

    getAll: async () => {
      fastify.log.info(`Getting a reel`);

      const reels = fastify.transactions.reels.getAll();
      return reels;
    },
  };
};

export { reelsService };
import { TransactionHelpers } from "src/core/database/database.transactions";

const createMockTransactions = (overrides: Partial<TransactionHelpers> = {}) => {
  return {
    posts: {
      getById: jest.fn(),
      getAll: jest.fn(),
      create: jest.fn(),
    },
    reels: {
      getById: jest.fn(),
      getAll: jest.fn(),
      create: jest.fn(),
    },
    ...overrides // Hier kannst du spezifische Mocks für den aktuellen Test "reingrätschen"
  } as unknown as TransactionHelpers;
};

/*
Use the code like this:

const app = Fastify();
const transactionsMock = createMockTransactions({
    posts: {
      ...createMockTransactions().posts, // Standard-Mocks behalten
      getAll: jest.fn().mockReturnValue([{ id: 1, title: "Win!" }])
    }
  });
  app.decorate("transactions", transactionsMock);

*/

export { createMockTransactions };
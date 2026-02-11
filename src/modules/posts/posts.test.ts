import Fastify from "fastify";
import { postsRoutes } from "./posts.routes";
import { createMockTransactions } from "src/test-utils";

describe("GET /posts", () => {
  it("should return a list of posts with a 200 status code", async () => {
    const app = Fastify();
    await app.register(postsRoutes);
    const newPostPayload = {
      img_url: "http://example.com/new-image.jpg",
      caption: "A brand new post from our test!",
    };

    const createdPost = { ...newPostPayload, id: 1 };

    const transactionsMock = createMockTransactions({
      posts: {
        ...createMockTransactions().posts, // Standard-Mocks behalten
        getAll: jest.fn().mockReturnValue(createdPost)
      }
    });
    
    app.decorate("transactions", transactionsMock);

    const response = await app.inject({
      method: "GET",
      url: "/posts",
    });

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.payload)).toEqual(createdPost);
  });
});

describe("POST /posts", () => {
  it("should create a new post and return it with a 201 status code", async () => {
    const app = Fastify();

    const newPostPayload = {
      img_url: "http://example.com/new-image.jpg",
      caption: "A brand new post from our test!",
    };

    const createdPost = { ...newPostPayload, id: 1 };

    const transactionsMock = createMockTransactions({
      posts: {
        ...createMockTransactions().posts, // Standard-Mocks behalten
        create: jest.fn().mockReturnValue(createdPost)
      }
    });
    
    app.decorate("transactions", transactionsMock);

    app.register(postsRoutes);

    const response = await app.inject({
      method: "POST",
      url: "/posts",
      payload: newPostPayload,
    });

    expect(response.statusCode).toBe(201);
    expect(JSON.parse(response.payload)).toEqual(createdPost);
  });
});
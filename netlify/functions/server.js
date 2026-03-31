import { db } from "../../db/index.js";
import { users, posts } from "../../db/schema.js";
import { eq } from "drizzle-orm";

export const handler = async (event) => {
  const { httpMethod, path, body } = event;

  try {
    // GET /api/users - Get all users
    if (httpMethod === "GET" && path === "/api/users") {
      const allUsers = await db.select().from(users);
      return {
        statusCode: 200,
        body: JSON.stringify({ data: allUsers }),
      };
    }

    // POST /api/users - Create a new user
    if (httpMethod === "POST" && path === "/api/users") {
      const { name, email } = JSON.parse(body);
      const newUser = await db.insert(users).values({ name, email }).returning();
      return {
        statusCode: 201,
        body: JSON.stringify({ data: newUser[0] }),
      };
    }

    // GET /api/posts - Get all posts
    if (httpMethod === "GET" && path === "/api/posts") {
      const allPosts = await db.select().from(posts);
      return {
        statusCode: 200,
        body: JSON.stringify({ data: allPosts }),
      };
    }

    // POST /api/posts - Create a new post
    if (httpMethod === "POST" && path === "/api/posts") {
      const { title, content, userId } = JSON.parse(body);
      const newPost = await db.insert(posts).values({ title, content, userId }).returning();
      return {
        statusCode: 201,
        body: JSON.stringify({ data: newPost[0] }),
      };
    }

    return {
      statusCode: 404,
      body: JSON.stringify({ error: "Not found" }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};

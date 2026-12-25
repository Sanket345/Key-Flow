import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { User, Snippet } from "../models/index.js";
test("HTTP cookie flow and input checks with in-memory stubs", async (t) => {
  process.env.CLIENT_URL = "http://localhost:5173";
  process.env.JWT_SECRET = "a".repeat(48);
  const { default: app } = await import("../app.js");
  let user;
  t.mock.method(User, "create", async (p) => (user = new User(p)));
  t.mock.method(User, "findOne", async () => user);
  t.mock.method(Snippet, "aggregate", async () => [
    { language: "cpp", text: "abc" },
  ]);
  const agent = request
    .agent(app)
    .set("Origin", process.env.CLIENT_URL)
    .set("X-KeyFlow", "1");
  const p = {
    username: "hello",
    email: "example@example.org",
    password: "example-password",
  };
  await agent.get("/api/auth/me").expect(401);
  await request(app).post("/api/auth/signup").send(p).expect(403);
  await agent.post("/api/auth/signup").send(p).expect(201);
  assert.equal(
    (await agent.get("/api/auth/me").expect(200)).body.email,
    p.email,
  );
  await agent.get("/api/test/snippet?language=cpp").expect(200);
  await agent.post("/api/test/start").send({ duration: 13 }).expect(400);
  await agent.post("/api/auth/logout").expect(204);
  await agent.get("/api/auth/me").expect(401);
  await agent
    .post("/api/auth/login")
    .send({ email: p.email, password: p.password })
    .expect(200);
});

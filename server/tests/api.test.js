import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server-core";
import { Test, Snippet } from "../models/index.js";
import { score } from "../utils/common.js";
import data from "../snippets.json" with { type: "json" };
test("scoring and original passages", () => {
  assert.deepEqual(score("abcde", "abXde", 15), {
    wpm: 3.2,
    rawWpm: 4,
    accuracy: 80,
    correct: 4,
    total: 5,
    incorrect: 1,
  });
  for (const list of Object.values(data)) assert.equal(list.length, 50);
});
test("authenticated test lifecycle", async (t) => {
  process.env.CLIENT_URL = "http://localhost:5173";
  process.env.JWT_SECRET = "a".repeat(48);
  const { default: app } = await import("../app.js");
  const db = await MongoMemoryServer.create();
  t.after(async () => {
    await mongoose.disconnect();
    await db.stop();
  });
  await mongoose.connect(db.getUri());
  const agent = request
    .agent(app)
    .set("Origin", process.env.CLIENT_URL)
    .set("X-KeyFlow", "1");
  const p = {
    email: "test@example.org",
    username: "test",
    password: "examplePass1",
  };
  await request(app).get("/api/test/stats").expect(401);
  await request(app).post("/api/auth/signup").send(p).expect(403);
  await agent.post("/api/auth/signup").send(p).expect(201);
  await agent.get("/api/auth/me").expect(200);
  await Snippet.create({ language: "cpp", text: "abcde" });
  const snippet = await agent.get("/api/test/snippet?language=cpp").expect(200);
  const {
    body: { sessionId },
  } = await agent
    .post("/api/test/start")
    .send({ duration: 15, snippetId: snippet.body._id })
    .expect(201);
  const submit = () =>
    agent.post("/api/test/submit").send({ sessionId, typedText: "abcdX" });
  await submit().expect(422);
  await Test.updateOne(
    { _id: sessionId },
    { startedAt: new Date(Date.now() - 15000) },
  );
  const saved = await submit().expect(200);
  assert.equal(saved.body.result.accuracy, 80);
  await submit().expect(409);
  const stats = (await agent.get("/api/test/stats").expect(200)).body;
  assert.deepEqual(Object.keys(stats).sort(), [
    "byLanguage",
    "daily",
    "overall",
    "personalBests",
    "recent",
  ]);
  assert.deepEqual(Object.keys(stats.daily[0]).sort(), [
    "_id",
    "avgAccuracy",
    "avgWpm",
  ]);
  assert.equal(stats.daily[0].avgAccuracy, 80);
  assert.equal(
    (await agent.get("/api/test/history?duration=15").expect(200)).body.total,
    1,
  );
  await agent.delete("/api/test/" + sessionId).expect(204);
  await agent.post("/api/auth/logout").expect(204);
  await agent.get("/api/auth/me").expect(401);
  await agent
    .post("/api/auth/login")
    .send({ email: p.email, password: p.password })
    .expect(200);
});

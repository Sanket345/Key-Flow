import { Router } from "express";
import { z } from "zod";
import { Test, Snippet, languages } from "../models/index.js";
import { auth } from "./auth.js";
import { id, parse, check, score } from "../utils/common.js";
const router = Router();
export default router;
const language = z.enum(languages);
const duration = z.number().refine((n) => [15, 30, 60, 120].includes(n));
router.get("/snippet", async (req, res) => {
  const filter = parse({ language }, req.query);
  const [snippet] = await Snippet.aggregate([
    { $match: filter },
    { $sample: { size: 1 } },
  ]);
  check(snippet, 404, "Run npm run seed first");
  res.json(snippet);
});
router.use(auth);
router.post("/start", async (req, res) => {
  const p = parse({ snippetId: id, duration }, req.body);
  const snippet = await Snippet.findById(p.snippetId);
  check(snippet, 404, "Unknown snippet");
  const test = await Test.create({
    user: req.user.id,
    language: snippet.language,
    text: snippet.text,
    duration: p.duration,
    startedAt: new Date(),
    expiresAt: new Date(Date.now() + (p.duration + 15) * 1000),
  });
  res.status(201).json({ sessionId: test.id });
});
router.post("/submit", async (req, res) => {
  const { sessionId, typedText } = parse(
    { sessionId: id, typedText: z.string().min(1).max(5000) },
    req.body,
  );
  const filter = {
    user: req.user._id,
    _id: sessionId,
    completedAt: { $exists: false },
    expiresAt: { $gt: new Date() },
  };
  const test = await Test.findOne(filter);
  check(test, 409, "Session unavailable");
  const { duration, language, text } = test;
  check(
    Date.now() - test.startedAt.getTime() >= duration * 1000 - 1000,
    422,
    "Too early",
  );
  check(
    typedText.length <= text.length && typedText.length <= duration * 25,
    422,
    "Invalid text length",
  );
  const result = score(text, typedText, duration);
  const previous = await Test.findOne({
    user: req.user._id,
    duration,
    language,
    completedAt: { $exists: true },
  }).sort("-wpm");
  const saved = await Test.findOneAndUpdate(
    { ...filter, expiresAt: { $gt: new Date() } },
    {
      $set: { ...result, completedAt: new Date() },
      $unset: { text: 1, expiresAt: 1 },
    },
    { new: true },
  );
  check(saved, 409, "Session unavailable");
  res.json({
    result: saved,
    newPersonalBest: !previous || result.wpm > previous.wpm,
  });
});
router.delete("/:id", async (req, res) => {
  const record = await Test.findOneAndDelete({
    _id: id.parse(req.params.id),
    user: req.user.id,
  });
  check(record, 404, "Test unavailable");
  res.sendStatus(204);
});
router.get("/history", async (req, res) => {
  const { page, limit, sort, order, ...filters } = parse(
    {
      language: language.optional(),
      duration: z.coerce.number().pipe(duration).optional(),
      page: z.coerce.number().int().min(1).max(100000).default(1),
      limit: z.coerce.number().int().min(1).max(100).default(20),
      sort: z.enum(["completedAt", "accuracy", "wpm"]).default("completedAt"),
      order: z.enum(["asc", "desc"]).default("desc"),
    },
    req.query,
  );
  const query = {
    ...filters,
    user: req.user.id,
    completedAt: { $exists: true },
  };
  const items = await Test.find(query)
    .sort({ [sort]: order === "asc" ? 1 : -1, _id: -1 })
    .skip((page - 1) * limit)
    .limit(limit);
  res.json({ items, page, limit, total: await Test.countDocuments(query) });
});
router.get("/stats", async (req, res) => {
  const metrics = {
    tests: { $sum: 1 },
    seconds: { $sum: "$duration" },
    avgWpm: { $avg: "$wpm" },
    bestWpm: { $max: "$wpm" },
    avgAccuracy: { $avg: "$accuracy" },
  };
  const [stats] = await Test.aggregate([
    { $match: { user: req.user._id, completedAt: { $exists: true } } },
    {
      $facet: {
        overall: [{ $group: { _id: null, ...metrics } }],
        byLanguage: [{ $group: { _id: "$language", ...metrics } }],
        personalBests: [
          {
            $group: {
              _id: { language: "$language", duration: "$duration" },
              wpm: { $max: "$wpm" },
            },
          },
        ],
        daily: [
          {
            $group: {
              _id: {
                $dateToString: {
                  date: "$completedAt",
                  format: "%Y-%m-%d",
                  timezone: "Asia/Kolkata",
                },
              },
              avgWpm: metrics.avgWpm,
              avgAccuracy: metrics.avgAccuracy,
            },
          },
          { $sort: { _id: 1 } },
        ],
        recent: [{ $sort: { completedAt: -1 } }, { $limit: 5 }],
      },
    },
  ]);
  stats.overall = stats.overall[0] ?? {
    tests: 0,
    seconds: 0,
    avgWpm: 0,
    bestWpm: 0,
    avgAccuracy: 0,
  };
  res.json(stats);
});

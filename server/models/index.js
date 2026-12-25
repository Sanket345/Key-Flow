import mongoose from "mongoose";
const { Schema, model } = mongoose;
export const User = model(
  "User",
  new Schema(
    {
      username: { type: String, required: true, unique: true },
      email: { type: String, required: true, unique: true },
      hash: { type: String, required: true },
      version: { type: Number, default: 0 },
      resetHash: String,
      resetUntil: Date,
    },
    { timestamps: true },
  ),
);
export const languages = ["english", "cpp", "java", "python"];
export const Snippet = model(
  "Snippet",
  new Schema({
    language: { type: String, enum: languages, index: true },
    text: String,
  }),
);
const test = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  language: { type: String, enum: languages },
  duration: { type: Number, enum: [15, 30, 60, 120] },
  text: String,
  startedAt: Date,
  expiresAt: { type: Date, expires: 0 },
  completedAt: Date,
  wpm: Number,
  rawWpm: Number,
  accuracy: Number,
  correct: Number,
  incorrect: Number,
  total: Number,
});
test.index({ user: 1, completedAt: -1 });
test.index({ user: 1, language: 1, duration: 1, wpm: -1 });
export const Test = model("Test", test);

import { z } from "zod";
export function check(ok, status, message) {
  if (!ok) throw Object.assign(new Error(message), { status });
}
export const parse = (schema, data) => z.strictObject(schema).parse(data);
export const id = z.string().regex(/^[a-f\d]{24}$/i);
export function score(text, typed, duration) {
  const total = typed.length;
  const correct = typed.split("").filter((c, i) => c === text[i]).length;
  const round = (n) => Math.round(n * 100) / 100;
  return {
    correct,
    total,
    incorrect: total - correct,
    wpm: round((correct * 12) / duration),
    rawWpm: round((total * 12) / duration),
    accuracy: round((correct * 100) / total),
  };
}

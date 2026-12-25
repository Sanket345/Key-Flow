import app from "./app.js";
import mongoose from "mongoose";
const { JWT_SECRET, CLIENT_URL, MONGODB_URI, PORT = 5000 } = process.env;
if (!CLIENT_URL || !MONGODB_URI || !JWT_SECRET || JWT_SECRET.length < 32)
  throw Error(
    "Configure CLIENT_URL, MONGODB_URI and JWT_SECRET (32+ characters) in .env",
  );
try {
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  await Promise.all(
    Object.values(mongoose.models).map((model) => model.init()),
  );
  app.listen(PORT, () => console.log("KeyFlow API listening on", PORT));
} catch (error) {
  console.error("Database startup failed", error.name);
  process.exit(1);
}

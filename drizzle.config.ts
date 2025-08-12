import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const dbFileName = process.env.DB_FILE_NAME;
if (!dbFileName) {
  console.warn("DB_FILE_NAME not set, using default: db.sqlite");
}

export default defineConfig({
  out: "./drizzle",
  casing: "snake_case",
  schema: ["./app/db/schema.ts"],
  dialect: "sqlite",
  dbCredentials: {
    url: dbFileName || "db.sqlite",
  },
});


// src/db/index.ts

import "dotenv/config";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is missing");
}

const client = postgres(databaseUrl, {
  max: 1,
  connect_timeout: 10,
  ssl: "require",
});

export const db = drizzle({ client });
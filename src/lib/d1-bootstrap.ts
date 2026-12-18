import { D1_SCHEMA_SQL } from "./d1-schema";

type D1Result<T = unknown> = Promise<T | null>;
type D1PreparedStatement = {
  first<T = unknown>(): D1Result<T>;
};
type D1Database = {
  prepare(sql: string): D1PreparedStatement;
  batch(statements: unknown[]): Promise<unknown>;
};

const schemaStatements = D1_SCHEMA_SQL.replace(/^\s*--.*$/gm, "")
  .split(";")
  .map((statement) => statement.trim())
  .filter(Boolean);

const ready = new WeakMap<object, Promise<void>>();

async function init(db: D1Database): Promise<void> {
  const hasUserTable = await db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'User'")
    .first();
  if (!hasUserTable) {
    await db.batch(schemaStatements.map((statement) => db.prepare(statement)));
  }
}

// Create the tables once per D1 binding. Safe to call on every request; later
// calls reuse the same promise. Demo data is not part of the worker bundle;
// load it separately with scripts/seed-d1.mjs.
export function ensureD1Ready(db: unknown): Promise<void> {
  const key = db as object;
  let promise = ready.get(key);
  if (!promise) {
    promise = init(db as D1Database).catch((error) => {
      ready.delete(key);
      throw error;
    });
    ready.set(key, promise);
  }
  return promise;
}

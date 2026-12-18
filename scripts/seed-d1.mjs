// Seed demo data into the D1 database (local by default).
// Usage: node scripts/seed-d1.mjs [--remote]
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import bcrypt from "bcryptjs";

const remote = process.argv.includes("--remote");
const passwordHash = await bcrypt.hash(process.env.SEED_PASSWORD ?? "password123", 10);
const now = new Date().toISOString();
const sqlString = (value) => `'${String(value).replace(/'/g, "''")}'`;

const subjects = [
  ["subj_math", "Mathematics"],
  ["subj_physics", "Physics"],
  ["subj_chemistry", "Chemistry"],
  ["subj_cs", "Computer Science"],
  ["subj_biology", "Biology"],
  ["subj_english", "English"],
  ["subj_history", "History"],
];

const users = [
  { id: "demo_alice", name: "Alice Johnson", email: "alice@example.com", college: "MIT", department: "CS", year: 2 },
  { id: "demo_bob", name: "Bob Smith", email: "bob@example.com", college: "Stanford", department: "Physics", year: 3 },
  { id: "demo_carol", name: "Carol Lee", email: "carol@example.com", college: "Harvard", department: "Math", year: 1 },
];

const statements = [
  ...subjects.map(
    ([id, name]) =>
      `INSERT OR IGNORE INTO "Subject" ("id", "name") VALUES (${sqlString(id)}, ${sqlString(name)});`,
  ),
  ...users.map(
    (u) =>
      `INSERT OR IGNORE INTO "User" ("id", "name", "email", "passwordHash", "role", "createdAt", "updatedAt") VALUES (${sqlString(u.id)}, ${sqlString(u.name)}, ${sqlString(u.email)}, ${sqlString(passwordHash)}, 'STUDENT', ${sqlString(now)}, ${sqlString(now)});`,
  ),
  ...users.map(
    (u) =>
      `INSERT OR IGNORE INTO "StudentProfile" ("id", "userId", "fullName", "college", "department", "year", "bio", "createdAt", "updatedAt") VALUES (${sqlString(`prof_${u.id}`)}, ${sqlString(u.id)}, ${sqlString(u.name)}, ${sqlString(u.college)}, ${sqlString(u.department)}, ${u.year}, 'Demo student', ${sqlString(now)}, ${sqlString(now)});`,
  ),
  ...users.map(
    (u) =>
      `INSERT OR IGNORE INTO "StudentSubject" ("id", "userId", "subjectId", "type") VALUES (${sqlString(`ss_${u.id}`)}, ${sqlString(u.id)}, 'subj_cs', 'studying');`,
  ),
];

const dir = mkdtempSync(join(tmpdir(), "studysync-seed-"));
const file = join(dir, "seed.sql");
writeFileSync(file, statements.join("\n"));

const args = [
  "node_modules/wrangler/bin/wrangler.js",
  "d1",
  "execute",
  "freebuff-next-db-local",
  remote ? "--remote" : "--local",
  `--file=${file}`,
  "--config",
  "freebuff.wrangler.jsonc",
];
const result = spawnSync(process.execPath, args, { stdio: "inherit" });
rmSync(dir, { recursive: true, force: true });
process.exit(result.status ?? 1);

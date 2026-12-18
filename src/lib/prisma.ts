import { PrismaClient } from "@prisma/client/wasm.js";
import { PrismaD1 } from "@prisma/adapter-d1";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { ensureD1Ready } from "./d1-bootstrap";

type D1 = ConstructorParameters<typeof PrismaD1>[0];

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
const clientsByDb = new WeakMap<object, PrismaClient>();

async function getClient(): Promise<PrismaClient> {
  try {
    const { env } = getCloudflareContext();
    const db = (env as { DB?: D1 }).DB;
    if (db) {
      await ensureD1Ready(db);
      let client = clientsByDb.get(db);
      if (!client) {
        client = new PrismaClient({ adapter: new PrismaD1(db) });
        clientsByDb.set(db, client);
      }
      return client;
    }
  } catch {
    // Not running in a Cloudflare Worker, for example in a plain Node script.
  }
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient();
  }
  return globalForPrisma.prisma;
}

// Resolve the client when a query runs, so the Worker reads the request's D1
// binding and Node scripts can still use DATABASE_URL.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, model) {
    return new Proxy({}, {
      get(_delegate, method) {
        return async (...args: unknown[]) => {
          const client = await getClient();
          const target = (client as unknown as Record<string, Record<string, (...a: unknown[]) => unknown>>)[
            String(model)
          ];
          return target[String(method)](...args);
        };
      },
    });
  },
});

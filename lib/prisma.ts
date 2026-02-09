import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Only use the Neon adapter in Vercel environment to avoid
// UV_HANDLE_CLOSING errors with 'ws' on local Windows builds.
const useAdapter = !!process.env.VERCEL;

console.error("DEBUG: Prisma Init - VERCEL env var:", process.env.VERCEL);
console.error("DEBUG: Prisma Init - useAdapter:", useAdapter);

let prismaInstance: PrismaClient;

if (useAdapter) {
  // On Vercel, this resolves to the real adapter with Neon/WS dependencies.
  // We use standard require so Vercel can trace and bundle the file.
  const { getAdapter } = require("./prisma-adapter");
  const adapter = getAdapter();
  
  if (adapter) {
    prismaInstance = new PrismaClient({ adapter, log: ["error"] });
  } else {
    prismaInstance = new PrismaClient({ log: ["error"] });
  }
} else {
  prismaInstance = new PrismaClient({ log: ["error"] });
}

export const prisma = globalForPrisma.prisma ?? prismaInstance;

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

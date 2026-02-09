import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Only use the Neon adapter in Vercel environment to avoid
// UV_HANDLE_CLOSING errors with 'ws' on local Windows builds.
const useAdapter = !!process.env.VERCEL;

let prismaInstance: PrismaClient;

if (useAdapter) {
  // Dynamically import the adapter logic to avoid loading 'ws' and other 
  // serverless-specific modules during local builds.
  // We use eval('require') to completely hide the import from Webpack/Turbopack
  // preventing it from bundling 'ws' and triggering UV_HANDLE_CLOSING on Windows.
  const requireFunc = eval("require");
  const { getAdapter } = requireFunc("./prisma-adapter");
  const adapter = getAdapter();
  
  prismaInstance = new PrismaClient({ adapter, log: ["error"] });
} else {
  prismaInstance = new PrismaClient({ log: ["error"] });
}

export const prisma = globalForPrisma.prisma ?? prismaInstance;

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

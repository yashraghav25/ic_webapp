export function getAdapter() {
  const { Pool, neonConfig } = require("@neondatabase/serverless");
  const { PrismaNeon } = require("@prisma/adapter-neon");
  const ws = require("ws");

  neonConfig.webSocketConstructor = ws;
  const connectionString = process.env.DATABASE_URL;
  
  if (!connectionString) {
    console.error("DATABASE_URL is missing in environment");
    throw new Error("DATABASE_URL is not defined. Please verify your environment variables.");
  }
  
  // Debug logging for Vercel (using error to ensure visibility)
  console.error("DEBUG: DATABASE_URL type:", typeof connectionString);
  console.error("DEBUG: DATABASE_URL length:", connectionString.length);
  // Log first 20 chars to verify protocol and part of user/host
  const masked = connectionString.substring(0, 20) + "...";
  console.error("DEBUG: DATABASE_URL prefix:", masked);
  console.error("DEBUG: DATABASE_URL is empty string?", connectionString === "");

  const pool = new Pool({ connectionString });
  const adapter = new PrismaNeon(pool);
  return adapter;
}

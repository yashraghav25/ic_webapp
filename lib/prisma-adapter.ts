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
  
  console.log("Initializing Neon Pool with connection string length:", connectionString.length);
  // Log masked version to be safe but verify content
  console.log("Connection string starts with:", connectionString.substring(0, 15) + "...");

  const pool = new Pool({ connectionString });
  const adapter = new PrismaNeon(pool);
  return adapter;
}

import { PrismaClient } from "@prisma/client";
import * as XLSX from "xlsx";
import path from "path";

// Hardcoded simplified URL for debugging
const dbUrl = "postgresql://neondb_owner:npg_TQtEu1hgH0li@ep-falling-scene-a1k400m5-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&connect_timeout=30";

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: dbUrl,
    },
  },
});

async function updateTracks() {
  try {
    const filePath = path.join(process.cwd(), "public", "tracks.xlsx");
    console.log(`Reading file from: ${filePath}`);
    
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet);

    console.log(`Processing ${data.length} rows from Excel...`);

    console.log("Checking database connection...");
    const userCount = await prisma.registration.count();
    console.log(`Connection successful. Current registration count: ${userCount}`);

    let updatedCount = 0;
    let notFoundCount = 0;

    for (const item of data) {
      const row = item as any;
      const email = row["Registered Email Address  "]?.toString().trim().toLowerCase();
      const track1 = row["New Track Priority 1"]?.toString().trim();
      const track2 = row["New Track Priority 2"]?.toString().trim();
      const track3 = row["New Track Priority 3"]?.toString().trim();

      if (!email) continue;

      try {
        const updateResult = await prisma.registration.updateMany({
            where: {
              email: email
            },
            data: {
              track1: track1,
              track2: track2,
              track3: track3
            }
          });

          if (updateResult.count > 0) {
            console.log(`✅ Updated: ${email}`);
            updatedCount++;
          } else {
            console.log(`⚠️ Not found: ${email}`);
            notFoundCount++;
          }
      } catch (innerError: any) {
        console.error(`❌ Error updating ${email}:`, innerError.message);
      }
    }

    console.log("-----------------------------------------");
    console.log(`Total Updates: ${updatedCount}`);
    console.log(`Total Not Found: ${notFoundCount}`);

  } catch (error: any) {
    console.error("Critical error:", error.message || error);
  } finally {
    await prisma.$disconnect();
  }
}

updateTracks();

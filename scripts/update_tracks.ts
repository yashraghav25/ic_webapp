import { PrismaClient } from '@prisma/client';
import * as xlsx from 'xlsx';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  const filePath = path.resolve(__dirname, '../data/Integral Cup 2026 — Track & Center Preference Change Request (Responses).xlsx');
  const workbook = xlsx.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const data: any[] = xlsx.utils.sheet_to_json(sheet);

  console.log(`Found ${data.length} rows in the Excel file.`);

  let updatedCount = 0;
  let notFoundCount = 0;

  for (const row of data) {
    const email = row['Registered Email Address  ']?.toString().trim() || row['Email Address']?.toString().trim();
    if (!email) {
      console.log('Skipping row without email address:', row);
      continue;
    }

    const track1 = row['New Track Priority 1']?.toString().trim();
    const track2 = row['New Track Priority 2']?.toString().trim();
    const track3 = row['New Track Priority 3']?.toString().trim();

    if (!track1 || !track2 || !track3) {
      console.log(`Skipping ${email} due to missing track preferences.`);
      continue;
    }

    try {
      const registration = await prisma.registration.findUnique({
        where: { email: email.toLowerCase() },
      });

      if (registration) {
        await prisma.registration.update({
          where: { email: email.toLowerCase() },
          data: {
            track1,
            track2,
            track3,
          },
        });
        console.log(`Updated tracks for ${email}`);
        updatedCount++;
      } else {
        console.log(`Email not found in DB: ${email}`);
        notFoundCount++;
      }
    } catch (error) {
      console.error(`Error processing ${email}:`, error);
    }
  }

  console.log('\n--- Summary ---');
  console.log(`Successfully updated: ${updatedCount}`);
  console.log(`Emails not found in DB: ${notFoundCount}`);
  console.log('---------------');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

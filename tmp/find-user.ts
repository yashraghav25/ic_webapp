import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();

async function findUser() {
  try {
    const user = await prisma.registration.findFirst({
      where: {
        applicationId: "21340931"
      }
    });

    if (user) {
      console.log("USER_EMAIL:", user.email);
    } else {
      console.log("User not found with applicationId: 21340931");
      
      // Try searching by name as fallback
      const userByName = await prisma.registration.findFirst({
        where: {
          fullName: {
            contains: "Aanchal Jha",
            mode: "insensitive"
          }
        }
      });
      if (userByName) {
        console.log("Found User by name:", JSON.stringify(userByName, null, 2));
      } else {
        console.log("User not found by name either");
      }
    }
  } catch (err) {
    console.error("Prisma error:", err);
  } finally {
    await prisma.$disconnect();
  }
}

findUser();

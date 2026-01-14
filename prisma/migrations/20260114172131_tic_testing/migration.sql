/*
  Warnings:

  - Made the column `track2` on table `Registration` required. This step will fail if there are existing NULL values in that column.
  - Made the column `track3` on table `Registration` required. This step will fail if there are existing NULL values in that column.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Registration" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fullName" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "whatsapp" BOOLEAN,
    "photo" TEXT,
    "institute" TEXT NOT NULL,
    "degree" TEXT NOT NULL,
    "branch" TEXT NOT NULL,
    "yearOfStudy" TEXT NOT NULL,
    "gradYear" TEXT NOT NULL,
    "cpi" TEXT NOT NULL,
    "rollNumber" TEXT NOT NULL,
    "track1" TEXT NOT NULL,
    "track2" TEXT NOT NULL,
    "track3" TEXT NOT NULL,
    "centre1" TEXT NOT NULL,
    "centre2" TEXT,
    "mathCompetitions" TEXT,
    "mathResearch" TEXT,
    "mathPublications" TEXT,
    "academicHonors" TEXT,
    "competitionRankings" TEXT,
    "otherAchievements" TEXT,
    "careerInterest" TEXT,
    "dreamRole" TEXT,
    "reasonForCompeting" TEXT,
    "extraInfo" TEXT,
    "consent" BOOLEAN NOT NULL DEFAULT false
);
INSERT INTO "new_Registration" ("academicHonors", "branch", "careerInterest", "centre1", "centre2", "competitionRankings", "consent", "cpi", "createdAt", "degree", "dreamRole", "email", "extraInfo", "fullName", "gender", "gradYear", "id", "institute", "mathCompetitions", "mathPublications", "mathResearch", "otherAchievements", "phone", "photo", "reasonForCompeting", "rollNumber", "track1", "track2", "track3", "whatsapp", "yearOfStudy") SELECT "academicHonors", "branch", "careerInterest", "centre1", "centre2", "competitionRankings", "consent", "cpi", "createdAt", "degree", "dreamRole", "email", "extraInfo", "fullName", "gender", "gradYear", "id", "institute", "mathCompetitions", "mathPublications", "mathResearch", "otherAchievements", "phone", "photo", "reasonForCompeting", "rollNumber", "track1", "track2", "track3", "whatsapp", "yearOfStudy" FROM "Registration";
DROP TABLE "Registration";
ALTER TABLE "new_Registration" RENAME TO "Registration";
CREATE UNIQUE INDEX "Registration_email_key" ON "Registration"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

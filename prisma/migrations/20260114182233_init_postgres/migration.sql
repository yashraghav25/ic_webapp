-- CreateTable
CREATE TABLE "Registration" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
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
    "centre2" TEXT NOT NULL,
    "centre3" TEXT NOT NULL,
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
    "consent" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Registration_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Registration_email_key" ON "Registration"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Registration_phone_key" ON "Registration"("phone");

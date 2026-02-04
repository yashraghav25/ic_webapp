import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { validateRegistration } from "./utils/validation";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Server-side validation
    const validation = validateRegistration(body);
    if (!validation.valid) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    // Convert consents array to single boolean
    const consent =
      body.consent ?? body.consents?.every((c: boolean) => c === true) ?? false;

    // Create record in DB
    const registration = await prisma.registration.create({
      data: {
        fullName: body.fullName,
        gender: body.gender,
        email: body.email,
        phone: body.phone,
        whatsapp: body.whatsapp,
        photo: body.photo, // Cloudinary URL

        institute: body.institute,
        degree: body.degree,
        branch: body.branch,
        yearOfStudy: body.yearOfStudy,
        gradYear: body.gradYear,
        cpi: body.cpi,
        rollNumber: body.rollNumber,
        resume: body.resume,

        track1: body.track1,
        track2: body.track2,
        track3: body.track3,

        centre1: body.centre1,
        centre2: body.centre2,
        centre3: body.centre3,

        mathCompetitions: body.mathCompetitions || null,
        mathResearch: body.mathResearch || null,
        mathPublications: body.mathPublications || null,
        academicHonors: body.academicHonors || null,
        competitionRankings: body.competitionRankings || null,
        otherAchievements: body.otherAchievements || null,
        careerInterest: body.careerInterest || null,
        dreamRole: body.dreamRole || null,
        reasonForCompeting: body.reasonForCompeting || null,
        extraInfo: body.extraInfo || null,

        consent: consent,
      } as any,
    });

    return NextResponse.json({
      success: true,
      id: registration.id,
      email: registration.email,
      photo: registration.photo,
    });
  } catch (error: any) {
    console.error("Registration Error:", error);

    // Handle unique constraint violation (duplicate email or phone)
    if (error.code === "P2002") {
      const target = error.meta?.target as string[];
      if (target?.includes("email")) {
        return NextResponse.json(
          {
            success: false,
            error: "This email is already registered",
          },
          { status: 409 }
        );
      }
      if (target?.includes("phone")) {
        return NextResponse.json(
          {
            success: false,
            error: "This phone number is already registered",
          },
          { status: 409 }
        );
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to register",
      },
      { status: 500 }
    );
  }
}

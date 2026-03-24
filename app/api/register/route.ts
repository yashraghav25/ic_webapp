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

    // Track Mapping for ID Generation
    const TRACK_MAP: { [key: string]: string } = {
       "Integration & Analysis": "1",
       "Linear Algebra & Optimization": "2",
       "Probability & Statistics Uncertainty": "3",
       "Game Theory": "4"
    };

    // Calculate Application ID part 1: Track preferences
    // If a track is not selected, we infer the 4th one.
    // However, the form ensures 3 tracks are selected. Ideally, we map the 3 selected
    // and the 4th is the one NOT in [track1, track2, track3].
    // The user's prompt says: "assign each track a single number from 1 to 4".
    // "the order in which the tracks are selected make the first four digit"
    // Wait, if they select 3 tracks, how do we get 4 digits?
    // "assign each track a single number... make the first four digit"
    // Interpretation: Rank 1 ID + Rank 2 ID + Rank 3 ID + Rank 4 ID.

    const allTracks = [
       "Integration & Analysis", 
       "Linear Algebra & Optimization", 
       "Probability & Statistics Uncertainty", 
       "Game Theory"
    ];
    
    const selectedTracks = [body.track1, body.track2, body.track3];
    const missingTrack = allTracks.find(t => !selectedTracks.includes(t)) || "";

    const digit1 = TRACK_MAP[body.track1] || "0";
    const digit2 = TRACK_MAP[body.track2] || "0";
    const digit3 = TRACK_MAP[body.track3] || "0";
    const digit4 = TRACK_MAP[missingTrack] || "0";

    const idPrefix = `${digit1}${digit2}${digit3}${digit4}`;

    // Get current count of registrations to generate sequential part
    const count = await prisma.registration.count();
    const sequence = (count + 1).toString().padStart(4, "0");

    const applicationId = `${idPrefix}${sequence}`;
    
    // Create record in DB with applicationID
    const registration = await prisma.registration.create({
      data: {
        fullName: body.fullName,
        gender: body.gender,
        email: body.email,
        phone: body.phone,
        whatsapp: body.whatsapp,
        photo: body.photo,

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
        applicationId: applicationId,
      }
    });

    // Send Email via Resend
    try {
      const { Resend } = await import("resend");
      const { getHtmlTemplate } = await import("@/lib/email-template");
      
      const resend = new Resend(process.env.RESEND_API_KEY);
      
      await resend.emails.send({
        from: "Integral Cup <admin@stemvibe.org>",
        to: [body.email],
        subject: "Integral Cup 2026 - Registration Confirmed",
        html: getHtmlTemplate(body.fullName, applicationId, body.institute)
      });
    } catch (emailError) {
      console.error("Failed to send confirmation email:", emailError);
    }

    // Send Exam Link Email (fire-and-forget)
    try {
      const { sendExamLinkEmail, generateUsername } = await import("@/lib/examLinkEmail");
      
      const username = generateUsername(body.fullName);
      const examEmailResult = await sendExamLinkEmail(
        {
          fullName: body.fullName,
          email: body.email,
          applicationId: applicationId,
          centre1: body.centre1,
          track1: body.track1,
          track2: body.track2,
          track3: body.track3,
        },
        username
      );

      if (!examEmailResult.sent) {
        console.error("Failed to send exam-link email:", examEmailResult.reason);
      }
    } catch (examEmailError) {
      console.error("Failed to send exam-link email:", examEmailError);
      // Don't fail registration if exam-link email fails
    }

    return NextResponse.json({
      success: true,
      id: registration.id,
      applicationId: registration.applicationId,
      email: registration.email,
      photo: registration.photo,
    });
  } catch (error: any) {
    console.error("Registration Error:", error);

    // Handle unique constraint violation
    if (error.code === "P2002") {
      const target = error.meta?.target as string[];
      if (target?.includes("email")) {
        return NextResponse.json(
          { success: false, error: "This email is already registered" },
          { status: 409 }
        );
      }
      if (target?.includes("phone")) {
        return NextResponse.json(
          { success: false, error: "This phone number is already registered" },
          { status: 409 }
        );
      }
      if (target?.includes("applicationId")) {
         // Rare race condition check
         return NextResponse.json(
          { success: false, error: "Please try again (ID Generation Conflict)" },
          { status: 409 }
        );
      }
    }

    return NextResponse.json(
      { success: false, error: error.message || "Failed to register" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Create record in DB
    const registration = await prisma.registration.create({
      data: {
        fullName: body.fullName,
        gender: body.gender,
        email: body.email,
        phone: body.phone,
        whatsapp: body.whatsapp,
        photo: body.photo, // Base64 string
        
        institute: body.institute,
        degree: body.degree,
        branch: body.branch,
        yearOfStudy: body.yearOfStudy,
        gradYear: body.gradYear,
        cpi: body.cpi,
        rollNumber: body.rollNumber,
        
        track1: body.track1,
        track2: body.track2,
        track3: body.track3,
        
        centre1: body.centre1,
        centre2: body.centre2,
        
        extraInfo: body.extraInfo,
        consent: body.consent,
      },
    });

    return NextResponse.json({ success: true, id: registration.id });
  } catch (error) {
    console.error("Registration Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to register" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const email = searchParams.get("email");

    if (!id && !email) {
      return NextResponse.json(
        { success: false, error: "Registration ID or email is required" },
        { status: 400 }
      );
    }

    let registration;
    if (id) {
      registration = await prisma.registration.findUnique({
        where: { id },
        select: {
          id: true,
          email: true,
          photo: true,
          fullName: true,
        },
      });
    } else if (email) {
      // Email is unique, so findFirst with unique email is equivalent to findUnique
      registration = await prisma.registration.findFirst({
        where: { email },
        select: {
          id: true,
          email: true,
          photo: true,
          fullName: true,
        },
      });
    }

    if (!registration) {
      return NextResponse.json(
        { success: false, error: "Registration not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: registration,
    });
  } catch (error: any) {
    console.error("Get Registration Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to fetch registration",
      },
      { status: 500 }
    );
  }
}

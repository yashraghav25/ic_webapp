import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: Request) {
  try {
    const { file } = await request.json(); // Expecting base64 string

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file provided" },
        { status: 400 }
      );
    }

    // Validate base64 format (must be PDF)
    if (!file.startsWith("data:application/pdf")) {
      return NextResponse.json(
        { success: false, error: "Invalid file format. Only PDF allowed." },
        { status: 400 }
      );
    }

     // Extract base64 data
    const matches = file.match(/^data:application\/pdf;base64,(.+)$/);
    if (!matches) {
        return NextResponse.json({ success: false, error: "Invalid base64 PDF format" }, { status: 400 });
    }
    const [, base64Data] = matches;


    // Validate size (max 4MB due to Vercel's 4.5MB payload limit)
    const fileBuffer = Buffer.from(base64Data, "base64");
    const sizeInMB = fileBuffer.length / (1024 * 1024);
    if (sizeInMB > 4) {
      return NextResponse.json(
        { success: false, error: "File size must be less than 4MB" },
        { status: 400 }
      );
    }

    // Upload to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload(
        file,
        {
          folder: "ic_webapp/resumes",
          resource_type: "auto", // 'auto' or 'raw' usually works for PDFs
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
    });

    const result = uploadResult as { secure_url: string; public_id: string };

    return NextResponse.json({
      success: true,
      url: result.secure_url,
      publicId: result.public_id,
    });
  } catch (error: any) {
    console.error("Cloudinary Upload Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to upload file",
      },
      { status: 500 }
    );
  }
}

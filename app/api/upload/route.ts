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
    const { image } = await request.json();

    if (!image) {
      return NextResponse.json(
        { success: false, error: "No image provided" },
        { status: 400 }
      );
    }

    // Validate base64 image format
    if (!image.startsWith("data:image/")) {
      return NextResponse.json(
        { success: false, error: "Invalid image format" },
        { status: 400 }
      );
    }

    // Extract image format
    const matches = image.match(/^data:image\/(\w+);base64,(.+)$/);
    if (!matches) {
      return NextResponse.json(
        { success: false, error: "Invalid base64 image format" },
        { status: 400 }
      );
    }

    const [, format, base64Data] = matches;

    // Validate format (JPG/PNG only)
    if (!["jpeg", "jpg", "png"].includes(format.toLowerCase())) {
      return NextResponse.json(
        { success: false, error: "Only JPG and PNG images are allowed" },
        { status: 400 }
      );
    }

    // Validate size (max 2MB)
    const imageBuffer = Buffer.from(base64Data, "base64");
    const sizeInMB = imageBuffer.length / (1024 * 1024);
    if (sizeInMB > 2) {
      return NextResponse.json(
        { success: false, error: "Image size must be less than 2MB" },
        { status: 400 }
      );
    }

    // Upload to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload(
        `data:image/${format};base64,${base64Data}`,
        {
          folder: "ic_webapp/profiles",
          resource_type: "image",
          transformation: [
            { width: 800, height: 800, crop: "limit" },
            { quality: "auto" },
          ],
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
        error: error.message || "Failed to upload image",
      },
      { status: 500 }
    );
  }
}

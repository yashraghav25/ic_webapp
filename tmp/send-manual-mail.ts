import { Resend } from "resend";
import { getHtmlTemplate } from "../lib/email-template";
import dotenv from "dotenv";

dotenv.config();

async function sendManualMail() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY not found in .env");
    process.exit(1);
  }

  const resend = new Resend(apiKey);

  const email = "aanchaljha073@gmail.com";
  const fullName = "Aanchal Jha";
  const applicationId = "21340931";
  const instituteName = "IGDTUW";

  console.log(`Sending email to ${email}...`);

  try {
    const { data, error } = await resend.emails.send({
      from: "Integral Cup <admin@stemvibe.org>",
      to: [email],
      subject: "Integral Cup 2026 - Registration Confirmed",
      html: getHtmlTemplate(fullName, applicationId, instituteName),
    });

    if (error) {
      console.error("Error sending email:", error);
      process.exit(1);
    }

    console.log("Email sent successfully!", data);
  } catch (err) {
    console.error("Unexpected error:", err);
    process.exit(1);
  }
}

sendManualMail();

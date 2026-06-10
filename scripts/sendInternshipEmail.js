require("dotenv").config();

const EMAIL_FROM = { email: "admin@stemvibe.org", name: "The Integral Cup" };
const EMAIL_SUBJECT = "Internship Verification - Yash Raghav";
const EMAIL_TO = "yashraghav.work@gmail.com";

const EMAIL_TEXT = `This is to certify that Mr. Yash Raghav worked as a Full Stack Developer Intern at The Integral Cup (Powered by Stemvibe) from January 2026 to March 2026.

During his internship, he was responsible for the design and development of a large-scale registration and application management platform. His key contributions included:

• Engineering a registration system using Next.js, Prisma ORM, and PostgreSQL that successfully processed over 2,000 applications.

• Designing and implementing automated communication workflows using Node.js, ExcelJS, and XLSX, including email batching, logging, fallback handling, and dry-run validation to improve the reliability of registration and examination-related communications.

• Integrating Prisma ORM, Cloudinary, and Resend to automate document upload, storage, and communication pipelines, enabling seamless handling of applicant submissions and notifications.

• Contributing to both frontend and backend development, database design, API integration, and platform deployment activities as part of the core engineering team.

Throughout his internship, Yash demonstrated strong technical skills, ownership, and professionalism while working on production-grade systems that supported large-scale event registration and management workflows.

This email is being issued upon request as official verification of his internship and contributions at The Integral Cup and may be used for academic and institutional purposes.

Sincerely,

Piyush Kumar Jha
Founder & CEO
The Integral Cup`;

async function sendMailersendSingle(email) {
  const payload = {
    from: EMAIL_FROM,
    to: [ { email } ],
    subject: EMAIL_SUBJECT,
    text: EMAIL_TEXT
  };

  const response = await fetch("https://api.mailersend.com/v1/email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Requested-With": "XMLHttpRequest",
      "Authorization": `Bearer ${process.env.MAIL_SENDER_API_KEY}`
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`MailerSend API error (${response.status}): ${errText}`);
  }
  return true;
}

sendMailersendSingle(EMAIL_TO).then(() => {
  console.log("✅ Email sent successfully to " + EMAIL_TO);
}).catch((err) => {
  console.error("❌ Failed to send email:", err.message);
});

export const getHtmlTemplate = (
  fullName: string,
  applicationId: string,
  instituteName: string
) => {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Integral Cup 2026 - Registration Confirmed</title>
  </head>

  <body style="margin:0; padding:0; background-color:#1B1B1B;">

    <!-- FULL WRAPPER -->
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#1B1B1B;">
      <tr>
        <td align="center">

          <!-- MAIN CONTAINER -->
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0"
            style="width:600px; max-width:600px; background-color:#1B1B1B; font-family:Arial, sans-serif;">

            <!-- BORDER BOX -->
            <tr>
              <td style="padding:16px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                  style="border:1px solid #404040; background-color:#1B1B1B;">

                  <!-- HEADER IMAGE -->
                  <tr>
                    <td align="center" style="background-color:#151515; padding:20px;">
                      <img
                        src="https://res.cloudinary.com/djixasaff/image/upload/v1770312817/integral-cup-header-mail_g9phal.png"
                        alt="Integral Cup 2026"
                        width="520"
                        style="width:100%; max-width:520px; height:auto; display:block; border:0;"
                      />
                    </td>
                  </tr>

                  <!-- BODY CONTENT -->
                  <tr>
                    <td style="padding:32px 26px;">

                      <!-- GREETING -->
                      <p style="margin:0; font-size:26px; font-weight:800; line-height:32px; color:#F33F3F; text-transform:uppercase;">
                        HELLO ${fullName.toUpperCase()},
                      </p>

                      <!-- INTRO TEXT -->
                      <p style="margin:18px 0 0 0; font-size:16px; font-weight:400; line-height:24px; color:#FFFFFF;">
                        Thank you for your interest in being a participant for
                        <b>The Integral Cup 2026.</b>
                      </p>

                      <p style="margin:18px 0 0 0; font-size:16px; font-weight:400; line-height:24px; color:#FFFFFF;">
                        We have successfully received your submission.
                      </p>

                      <!-- DIVIDER -->
                      <div style="margin:28px 0; border-top:1px solid #404040;"></div>

                      <!-- APPLICATION ID LABEL -->
                      <p style="margin:0; font-size:14px; font-weight:700; color:#DEDEDE; text-transform:uppercase; letter-spacing:1px;">
                        <span style="color:#F33F3F; font-weight:800;">|</span>
                        &nbsp;APPLICATION ID:
                      </p>

                      <!-- APPLICATION ID VALUE -->
                      <p style="margin:10px 0 0 0; font-size:40px; font-weight:500; color:#D3D3D3;">
                        ${applicationId}
                      </p>

                      <!-- SPACE -->
                      <div style="height:28px;"></div>

                      <!-- INSTITUTION LABEL -->
                      <p style="margin:0; font-size:14px; font-weight:700; color:#DEDEDE; text-transform:uppercase; letter-spacing:1px;">
                        <span style="color:#F33F3F; font-weight:800;">|</span>
                        &nbsp;INSTITUTION NAME:
                      </p>

                      <!-- INSTITUTION VALUE -->
                      <p style="margin:12px 0 0 0; font-size:32px; font-weight:500; line-height:38px; color:#D3D3D3; text-transform:uppercase;">
                        ${instituteName}
                      </p>

                      <!-- DIVIDER -->
                      <div style="margin:28px 0; border-top:1px solid #404040;"></div>

                      <!-- FOOTER PARAGRAPHS -->
                      <p style="margin:0; font-size:16px; font-weight:400; line-height:24px; color:#FFFFFF;">
                        Our team is currently reviewing all applications.
                      </p>

                      <p style="margin:18px 0 0 0; font-size:16px; font-weight:400; line-height:24px; color:#FFFFFF;">
                        You can expect to hear back from us within
                        <b>5–7 business days</b> regarding the next steps.
                      </p>

                      <p style="margin:18px 0 0 0; font-size:16px; font-weight:400; line-height:24px; color:#FFFFFF;">
                        If you need to update any information meanwhile, feel free to reply to this email mentioning your Application ID.
                      </p>

                      <!-- DIVIDER -->
                      <div style="margin:28px 0; border-top:1px solid #404040;"></div>

                      <!-- TRACK & CENTER PREFERENCE CHANGE -->
                      <p style="margin:0; font-size:14px; font-weight:700; color:#DEDEDE; text-transform:uppercase; letter-spacing:1px;">
                        <span style="color:#F33F3F; font-weight:800;">|</span>
                        &nbsp;TRACK &amp; CENTER PREFERENCE CHANGE REQUEST
                      </p>

                      <p style="margin:14px 0 0 0; font-size:16px; font-weight:400; line-height:24px; color:#FFFFFF;">
                        Fill this form only if you wish to change your track preferences, exam center, or both.
                        Ensure your details match exactly what you used during registration.
                      </p>

                      <!-- CTA BUTTON -->
                      <div style="margin:20px 0 0 0;">
                        <a href="https://forms.gle/NQp3r9HVsUhX2Jb87"
                          target="_blank"
                          style="display:inline-block; padding:12px 28px; background-color:#F33F3F; color:#FFFFFF; font-size:14px; font-weight:700; text-decoration:none; text-transform:uppercase; letter-spacing:1px; border-radius:4px;">
                          Open Change Request Form &rarr;
                        </a>
                      </div>

                      <!-- DIVIDER -->
                      <div style="margin:28px 0; border-top:1px solid #404040;"></div>

                      <p style="margin:18px 0 0 0; font-size:16px; font-weight:400; line-height:24px; color:#FFFFFF;">
                        Thank you for your patience and interest.
                      </p>

                      <!-- SIGNATURE -->
                      <p style="margin:26px 0 0 0; font-size:16px; font-weight:400; line-height:26px; color:#FFFFFF;">
                        Best regards,<br />
                        The Integral Cup Team<br /><br />
                        STEMvibe
                      </p>

                      <!-- STEMVIBE LOGO -->
                      <div style="margin-top:18px;">
                        <img
                          src="https://res.cloudinary.com/djixasaff/image/upload/v1770312817/integral-cup-footer-mail_vzucd3.png"
                          alt="STEMvibe Foundation"
                          width="140"
                          style="width:140px; max-width:140px; height:auto; display:block; border:0;"
                        />
                      </div>

                    </td>
                  </tr>

                </table>
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>
</html>
`;
};

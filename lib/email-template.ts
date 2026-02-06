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
            style="width:600px; max-width:600px; background-color:#FFFFFF; font-family:Arial, sans-serif;">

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
              <td style="padding:40px 40px;">

                <!-- GREETING -->
                <p style="margin:0 0 40px 0; font-size:24px; font-weight:700; line-height:30px; color:#F33F3F; text-transform:uppercase;">
                  HELLO ${fullName.toUpperCase()},
                </p>

                <!-- DIVIDER -->
                <div style="height:1px; background-color:#000000; width:100%; margin-bottom:20px;"></div>

                <!-- APPLICATION ID -->
                <p style="margin:0; font-size:14px; font-weight:700; color:#D3D3D3; text-transform:uppercase; letter-spacing:1px; border-left: 2px solid #F33F3F; padding-left: 10px;">
                  APPLICATION ID:
                </p>
                <p style="margin:5px 0 20px 0; font-size:28px; font-weight:400; color:#D3D3D3; padding-left: 12px;">
                  ${applicationId}
                </p>

                 <!-- INSTITUTION NAME -->
                <p style="margin:0; font-size:14px; font-weight:700; color:#D3D3D3; text-transform:uppercase; letter-spacing:1px; border-left: 2px solid #F33F3F; padding-left: 10px;">
                  INSTITUTION NAME:
                </p>
                <p style="margin:5px 0 0 0; font-size:24px; font-weight:400; color:#D3D3D3; text-transform:uppercase; padding-left: 12px; line-height: 1.2;">
                  ${instituteName}
                </p>

                 <!-- DIVIDER -->
                <div style="height:1px; background-color:#000000; width:100%; margin-top:40px; margin-bottom:40px;"></div>

                <!-- FOOTER LOGO -->
                <div>
                   <img
                      src="https://res.cloudinary.com/djixasaff/image/upload/v1770312817/integral-cup-footer-mail_vzucd3.png"
                      alt="STEMvibe Foundation"
                      width="100"
                      style="width:100px; max-width:100px; height:auto; display:block; border:0;"
                    />
                </div>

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

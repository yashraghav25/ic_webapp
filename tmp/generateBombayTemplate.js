// Script to generate the IIT Bombay email template with venue info
const fs = require("fs");
const path = require("path");

let html = fs.readFileSync(path.resolve(__dirname, "../templates/email-template.html"), "utf-8");

// Find the center_name row's closing </tr> and insert a venue row after it
const centerRowEnd = `{{center_name}}
                    </td>
                  </tr>`;

const venueRow = `{{center_name}}
                    </td>
                  </tr>
                  <tr>
                    <td style="font-size: 14px; color: #bdbdbd; padding: 4px 0">
                      Venue
                    </td>
                    <td
                      style="
                        font-size: 14px;
                        color: #ffffff;
                        padding: 4px 0;
                        font-weight: 700;
                      "
                    >
                      {{venue}}
                    </td>
                  </tr>`;

html = html.replace(centerRowEnd, venueRow);

fs.writeFileSync(path.resolve(__dirname, "../templates/email-template-bombay.html"), html, "utf-8");

console.log("✅ Created email-template-bombay.html");
console.log("Contains {{venue}}:", html.includes("{{venue}}"));

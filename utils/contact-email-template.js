export function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]
  );
}

export function buildContactEmailText({ name, email, subject, message, year = new Date().getFullYear() }) {
  return [
    "HARSHAL GUNJAL — PORTFOLIO",
    "NEW ENQUIRY",
    "========================================",
    "",
    "You've got a new message!",
    "Someone reached out through your portfolio contact form.",
    "",
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    "----------------------------------------",
    message,
    "----------------------------------------",
    "",
    "Reply to this enquiry:",
    `You can reply directly to this email — your response will go straight to ${email}.`,
    "",
    "Sent automatically from Harshal Gunjal's Portfolio",
    `© ${year} Harshal Gunjal. All rights reserved.`,
  ].join("\n");
}

export function buildContactEmailHtml({ name, email, subject, message, year = new Date().getFullYear() }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\r\n|\r|\n/g, "<br />");
  const replyHref = escapeHtml(
    `mailto:${email}?subject=${encodeURIComponent(`Re: ${subject}`)}`
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="x-apple-disable-message-reformatting" />
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no" />
  <title>Portfolio Contact: ${safeSubject}</title>
  <style>
    @media only screen and (max-width: 600px) {
      .email-shell { padding: 20px 12px !important; }
      .email-pad { padding-left: 20px !important; padding-right: 20px !important; }
      .header-stack { display: block !important; width: 100% !important; text-align: left !important; }
      .header-badge-cell { padding-top: 14px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#F3F6FA;-webkit-font-smoothing:antialiased;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1E293B;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    New enquiry from ${safeName}: ${safeSubject}
  </div>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#F3F6FA;">
    <tr>
      <td align="center" class="email-shell" style="padding:36px 16px;">
        <!--[if mso]>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" align="center">
        <tr><td>
        <![endif]-->
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;background-color:#FFFFFF;border-radius:14px;border:1px solid #E2E8F0;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td class="email-pad" style="background-color:#101B2D;padding:28px 32px;border-bottom:3px solid #2563EB;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td class="header-stack" valign="middle" style="text-align:left;">
                    <div style="font-size:20px;font-weight:700;line-height:1.25;letter-spacing:-0.3px;color:#FFFFFF;">
                      Harshal Gunjal
                    </div>
                    <div style="margin-top:4px;font-size:11px;font-weight:600;line-height:1.4;letter-spacing:1.2px;text-transform:uppercase;color:#93B4E8;">
                      Portfolio Notification
                    </div>
                  </td>
                  <td class="header-stack header-badge-cell" valign="middle" align="right" style="text-align:right;">
                    <span style="display:inline-block;padding:6px 12px;background-color:#2563EB;color:#FFFFFF;border-radius:999px;font-size:11px;font-weight:700;line-height:1;letter-spacing:0.8px;text-transform:uppercase;">
                      New Enquiry
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero section -->
          <tr>
            <td class="email-pad" style="padding:32px 32px 20px 32px;">
              <h1 style="margin:0 0 10px 0;font-size:24px;font-weight:700;line-height:1.25;letter-spacing:-0.4px;color:#101B2D;">
                You&#39;ve got a new message!
              </h1>
              <p style="margin:0;font-size:15px;line-height:1.6;color:#475569;">
                Someone contacted you through your portfolio website. Here are the full details of their enquiry.
              </p>
            </td>
          </tr>

          <!-- Contact details card -->
          <tr>
            <td class="email-pad" style="padding:4px 32px 24px 32px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;">
                <tr>
                  <td style="padding:20px 22px 16px 22px;border-bottom:1px solid #E2E8F0;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                      <tr>
                        <td width="88" valign="top" style="padding:0 12px 12px 0;font-size:12px;font-weight:600;letter-spacing:0.6px;text-transform:uppercase;color:#64748B;">
                          Name
                        </td>
                        <td valign="top" style="padding:0 0 12px 0;font-size:15px;font-weight:600;line-height:1.45;color:#101B2D;word-break:break-word;">
                          ${safeName}
                        </td>
                      </tr>
                      <tr>
                        <td width="88" valign="top" style="padding:0 12px 12px 0;font-size:12px;font-weight:600;letter-spacing:0.6px;text-transform:uppercase;color:#64748B;">
                          Email
                        </td>
                        <td valign="top" style="padding:0 0 12px 0;font-size:15px;font-weight:500;line-height:1.45;word-break:break-all;">
                          <a href="mailto:${safeEmail}" style="color:#2563EB;text-decoration:none;">${safeEmail}</a>
                        </td>
                      </tr>
                      <tr>
                        <td width="88" valign="top" style="padding:0 12px 0 0;font-size:12px;font-weight:600;letter-spacing:0.6px;text-transform:uppercase;color:#64748B;">
                          Subject
                        </td>
                        <td valign="top" style="padding:0;font-size:15px;font-weight:600;line-height:1.45;color:#101B2D;word-break:break-word;">
                          ${safeSubject}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:18px 22px 22px 22px;">
                    <div style="margin:0 0 10px 0;font-size:12px;font-weight:600;letter-spacing:0.6px;text-transform:uppercase;color:#64748B;">
                      Message
                    </div>
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#FFFFFF;border:1px solid #E2E8F0;border-radius:8px;">
                      <tr>
                        <td style="padding:16px 18px;font-size:15px;line-height:1.7;color:#1E293B;word-break:break-word;">
                          ${safeMessage}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Reply section -->
          <tr>
            <td class="email-pad" style="padding:0 32px 32px 32px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#EFF6FF;border:1px solid #BFDBFE;border-radius:10px;">
                <tr>
                  <td style="padding:20px 22px;">
                    <div style="margin:0 0 12px 0;font-size:14px;line-height:1.55;color:#1E3A5F;">
                      You can reply directly to this email &mdash; your response will be sent straight to <strong>${safeEmail}</strong>.
                    </div>
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="border-radius:8px;background-color:#2563EB;">
                          <a href="${replyHref}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:600;line-height:1;color:#FFFFFF;text-decoration:none;border-radius:8px;">
                            Reply to this enquiry
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>

        <!-- Footer -->
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;">
          <tr>
            <td align="center" style="padding:22px 16px 8px 16px;text-align:center;">
              <p style="margin:0 0 6px 0;font-size:12px;font-weight:600;line-height:1.5;color:#475569;">
                Sent automatically from Harshal Gunjal&#39;s Portfolio
              </p>
              <p style="margin:0;font-size:12px;line-height:1.5;color:#64748B;">
                &copy; ${year} Harshal Gunjal. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td></tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

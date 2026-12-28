type InquiryEmailFields = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  description: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export function renderInquiryEmail(fields: InquiryEmailFields) {
  const name = escapeHtml(fields.name);
  const email = escapeHtml(fields.email);
  const phone = escapeHtml(fields.phone);
  const subject = escapeHtml(fields.subject);
  const description = escapeHtml(fields.description).replace(
    /\r\n|\r|\n/g,
    "<br>",
  );
  const mailto = escapeHtml(
    `mailto:${encodeURIComponent(fields.email).replace("%40", "@")}`,
  );
  const replyUrl = `${mailto}?subject=${escapeHtml(encodeURIComponent(`Re: ${fields.subject}`))}`;

  // Inline styles and presentation tables preserve the layout in email clients.
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>New Artigiani inquiry</title>
</head>
<body style="margin:0;padding:0;background-color:#ddd3c0;color:#101010;font-family:Arial,Helvetica,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">A new inquiry from ${name}. Reply to start the conversation.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#ddd3c0;">
    <tr><td align="center" style="padding:24px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;table-layout:fixed;background-color:#f2ebdd;overflow-wrap:anywhere;word-wrap:break-word;">
        <tr><td style="padding:30px 28px;background-color:#101010;border-bottom:2px solid #8a6a32;">
          <p style="margin:0;color:#f2ebdd;font-family:Georgia,'Times New Roman',serif;font-size:36px;font-style:italic;line-height:1.2;">Artigiani</p>
          <p style="margin:10px 0 0;color:#c9a56a;font-size:10px;line-height:1.6;letter-spacing:2px;text-transform:uppercase;">Architectural &amp; sculptural wall art</p>
        </td></tr>
        <tr><td style="padding:32px 28px 24px;">
          <p style="margin:0 0 14px;color:#7c5f2d;font-size:11px;line-height:1.5;letter-spacing:2px;text-transform:uppercase;">New website inquiry</p>
          <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:32px;font-weight:normal;line-height:1.2;overflow-wrap:anywhere;word-wrap:break-word;">${subject}</h1>
          <p style="margin:16px 0 0;color:#555047;font-size:14px;line-height:1.7;">From ${name}</p>
        </td></tr>
        <tr><td style="padding:0 28px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;table-layout:fixed;border-top:1px solid #c8beac;border-bottom:1px solid #c8beac;">
            <tr><td style="padding:20px 0 12px;">
              <p style="margin:0 0 6px;color:#555047;font-size:10px;line-height:1.5;letter-spacing:1.5px;text-transform:uppercase;">Name</p>
              <p style="margin:0;font-size:15px;line-height:1.6;overflow-wrap:anywhere;word-wrap:break-word;">${name}</p>
            </td></tr>
            <tr><td style="padding:0 0 12px;">
              <p style="margin:0 0 6px;color:#555047;font-size:10px;line-height:1.5;letter-spacing:1.5px;text-transform:uppercase;">Email</p>
              <a href="${mailto}" style="color:#101010;font-size:15px;line-height:1.6;text-decoration:underline;overflow-wrap:anywhere;word-wrap:break-word;">${email}</a>
            </td></tr>
            <tr><td style="padding:0 0 20px;">
              <p style="margin:0 0 6px;color:#555047;font-size:10px;line-height:1.5;letter-spacing:1.5px;text-transform:uppercase;">Phone</p>
              <p style="margin:0;font-size:15px;line-height:1.6;overflow-wrap:anywhere;word-wrap:break-word;">${phone}</p>
            </td></tr>
          </table>
        </td></tr>
        <tr><td style="padding:26px 28px;">
          <h2 style="margin:0 0 14px;color:#555047;font-size:10px;font-weight:normal;line-height:1.5;letter-spacing:1.5px;text-transform:uppercase;">Message</h2>
          <p style="margin:0;font-size:15px;line-height:1.8;overflow-wrap:anywhere;word-wrap:break-word;">${description}</p>
        </td></tr>
        <tr><td style="padding:0 28px 32px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#7c5f2d" style="background-color:#7c5f2d;">
            <a href="${replyUrl}" style="display:inline-block;padding:16px 24px;border:1px solid #7c5f2d;color:#f2ebdd;font-size:12px;line-height:1.4;letter-spacing:1px;text-decoration:none;text-transform:uppercase;">Reply to inquiry &nbsp; &#8599;</a>
          </td></tr></table>
          <p style="margin:16px 0 0;color:#555047;font-size:12px;line-height:1.7;">You can also reply directly to this email to reach ${name}.</p>
        </td></tr>
        <tr><td style="padding:22px 28px;border-top:1px solid #c8beac;">
          <p style="margin:0;color:#555047;font-size:11px;line-height:1.7;">Sent from the Artigiani contact form.</p>
          <p style="margin:6px 0 0;color:#555047;font-size:11px;line-height:1.7;">Piazza Roma 4, 36078 Valdagno (Vicenza), Italy</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

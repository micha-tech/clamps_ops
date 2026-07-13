import "server-only";

export function plainTextToHtml(text: string) {
  const escaped = text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

  return escaped
    .split(/\r?\n/)
    .map((line) => (line ? `<p>${line}</p>` : "<br />"))
    .join("");
}

export function wrapPlatformEmailHtml({
  bodyHtml,
  title,
}: {
  bodyHtml: string;
  title: string;
}) {
  return `<!doctype html>
<html>
  <body style="margin:0;background:#f6f8fb;color:#182033;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f6f8fb;padding:24px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="640" cellspacing="0" cellpadding="0" style="max-width:640px;width:100%;background:#ffffff;border:1px solid #d8dee9;border-radius:8px;">
            <tr>
              <td style="padding:24px 28px;border-bottom:1px solid #d8dee9;">
                <p style="margin:0;color:#0b8fbd;font-size:13px;font-weight:700;">Clamps Engineering Solution Limited</p>
                <h1 style="margin:10px 0 0;font-size:22px;line-height:1.35;color:#182033;">${title}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 28px;font-size:15px;line-height:1.7;color:#25314d;">
                ${bodyHtml}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

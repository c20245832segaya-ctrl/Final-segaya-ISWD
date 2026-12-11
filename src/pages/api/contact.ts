import type { APIRoute } from "astro";
import { CONTACT_TO_EMAIL, RESEND_API_KEY } from "astro:env/server";
import { Resend } from "resend";

export const prerender = false;

function jsonResponse(body: { message?: string; error?: string }, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

function getTextField(formData: FormData, name: string): string | undefined {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : undefined;
}

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

export const POST: APIRoute = async ({ request }) => {
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    return jsonResponse({ error: "The contact form is not configured yet." }, 503);
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse({ error: "Please submit the form using the provided fields." }, 400);
  }

  const name = getTextField(formData, "name");
  const email = getTextField(formData, "email");
  const message = getTextField(formData, "message");

  if (!name || name.length > 80 || /[\r\n]/.test(name)) {
    return jsonResponse({ error: "Enter a name of 1 to 80 characters." }, 400);
  }
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: "Enter a valid email address." }, 400);
  }
  if (!message || message.length < 10 || message.length > 4000) {
    return jsonResponse({ error: "Your message must be between 10 and 4000 characters." }, 400);
  }

  const resend = new Resend(RESEND_API_KEY);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);
  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background-color:#f5efe6;font-family:Arial,Helvetica,sans-serif;color:#2a2320;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f5efe6;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:640px;background-color:#fdfbf7;border:1px solid #e4dcd2;">
            <tr>
              <td height="5" style="height:5px;background-color:#c7372b;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:32px 36px;background-color:#1a1614;">
                <p style="margin:0;color:#f26a5c;font-family:Georgia,'Times New Roman',serif;font-size:25px;line-height:1.2;">HER—12</p>
                <p style="margin:8px 0 0;color:#b8aba0;font-size:11px;font-weight:bold;letter-spacing:2px;">ILOILO HERITAGE GUIDE</p>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 36px 12px;">
                <p style="margin:0 0 10px;color:#c7372b;font-size:11px;font-weight:bold;letter-spacing:1.8px;">A NEW MESSAGE</p>
                <h1 style="margin:0;color:#2a2320;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:normal;line-height:1.25;">A story from Iloilo</h1>
                <p style="margin:12px 0 0;color:#6b5f55;font-size:15px;line-height:1.6;">Someone sent a message through the HER-12 website contact form.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 36px 8px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f5efe6;border-left:3px solid #c7372b;">
                  <tr>
                    <td style="padding:18px 20px;">
                      <p style="margin:0 0 5px;color:#6b5f55;font-size:11px;font-weight:bold;letter-spacing:1.2px;text-transform:uppercase;">From</p>
                      <p style="margin:0;color:#2a2320;font-size:16px;font-weight:bold;line-height:1.5;">${safeName}</p>
                      <p style="margin:3px 0 0;font-size:14px;line-height:1.5;"><a href="mailto:${safeEmail}" style="color:#9e2b23;text-decoration:underline;">${safeEmail}</a></p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 36px 32px;">
                <p style="margin:0 0 10px;color:#6b5f55;font-size:11px;font-weight:bold;letter-spacing:1.2px;text-transform:uppercase;">Message</p>
                <div style="padding:20px;background-color:#ffffff;border:1px solid #e4dcd2;color:#2a2320;font-size:15px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere;">${safeMessage}</div>
                <p style="margin:20px 0 0;color:#6b5f55;font-size:13px;line-height:1.6;">Reply to this email to respond directly to ${safeName}.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 36px;background-color:#1a1614;">
                <p style="margin:0;color:#f5efe6;font-family:Georgia,'Times New Roman',serif;font-size:16px;">Iloilo Heritage Guide</p>
                <p style="margin:5px 0 0;color:#b8aba0;font-size:12px;">HER—12 · Iloilo City, Philippines</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
  let sendError: unknown;
  try {
    const result = await resend.emails.send({
      from: "HER-12 Website <onboarding@resend.dev>",
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: "A new story for the Iloilo Heritage Guide",
      text: `From: ${name}\nEmail: ${email}\n\n${message}`,
      html,
    });
    sendError = result.error;
  } catch (error) {
    sendError = error;
  }

  if (sendError) {
    console.error("Resend could not deliver a HER-12 contact form message.", sendError);
    return jsonResponse({ error: "Your message could not be sent right now. Please try again later." }, 502);
  }

  return jsonResponse({ message: "Thanks for your message. We’ll be in touch soon." }, 200);
};

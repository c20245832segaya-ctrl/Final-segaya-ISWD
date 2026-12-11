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
  let sendError: unknown;
  try {
    const result = await resend.emails.send({
      from: "HER-12 Website <onboarding@resend.dev>",
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: "New HER-12 contact form message",
      text: `From: ${name}\nEmail: ${email}\n\n${message}`,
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

import { Resend } from "resend";

export async function POST(request) {
  const body = await request.json();
  const { name, email, company, companySize, message } = body || {};

  if (!name || !email || !message) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  const toAddress = process.env.CONTACT_TO_EMAIL;
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey || !toAddress) {
    // Not configured yet — log so the submission isn't silently lost during
    // local dev, but don't fail the request just because email isn't wired up.
    console.log("Contact form submission (RESEND_API_KEY / CONTACT_TO_EMAIL not set):", body);
    return Response.json({ ok: true, delivered: false });
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: "Green Lotus Ventures <onboarding@resend.dev>",
    to: toAddress,
    replyTo: email,
    subject: `New inquiry: ${name}${company ? ` (${company})` : ""}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "—"}`,
      `Company size: ${companySize || "—"}`,
      "",
      "Message:",
      message,
    ].join("\n"),
  });

  if (error) {
    console.error("Resend error:", error);
    return Response.json({ error: "Failed to send" }, { status: 502 });
  }

  return Response.json({ ok: true, delivered: true });
}

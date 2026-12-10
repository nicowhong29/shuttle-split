import { Resend } from "resend";

export async function sendSupportEmail(formData: FormData) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured in the environment.");
  }
  const resend = new Resend(apiKey);
  const name = formData.get("name") as string;
  const userEmail = formData.get("email") as string;
  const topic = formData.get("topic") as string;
  const message = formData.get("message") as string;

  await resend.emails.send({
    from: "Support Form <noreply@shuttlesplit.com>",
    to: "support@shuttlesplit.com",
    replyTo: userEmail,
    subject: `New Support Request from ${userEmail}`,
    text: [
      `Name: ${name}`,
      `Email: ${userEmail}`,
      `Topic: ${topic}`,
      `-------------------------`,
      message,
    ].join("\n"),
  });
}

"use server";

import { Resend } from "resend";

export type SupportEmailResult =
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export async function sendSupportEmail(
  formData: FormData,
): Promise<SupportEmailResult> {
  const name = String(formData.get("name") ?? "").trim();
  const userEmail = String(formData.get("email") ?? "").trim();
  const topic = String(formData.get("topic") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !userEmail || !message) {
    return {
      status: "error",
      message: "Please fill in your name, email, and message before sending.",
    };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(userEmail)) {
    return {
      status: "error",
      message: "Enter a valid email address so we can reply to you.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured in the environment.");
    return {
      status: "error",
      message:
        "We could not send your message right now. Please try again later or email us directly at support@shuttlesplit.com.",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Support Form <onboarding@resend.dev>",
      to: "nicowhong@gmail.com",
      replyTo: userEmail,
      subject: `New Support Request from ${userEmail}`,
      text: [
        `Name: ${name}`,
        `Email: ${userEmail}`,
        `Topic: ${topic || "General inquiry"}`,
        `-------------------------`,
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Failed to send support email via Resend.", error);
      return {
        status: "error",
        message:
          "We could not send your message. Please try again or email us directly at support@shuttlesplit.com.",
      };
    }

    return {
      status: "success",
      message:
        "Message sent. We received your request and will get back to you before your next match.",
    };
  } catch (error) {
    console.error("Failed to send support email.", error);
    return {
      status: "error",
      message:
        "We could not send your message. Please try again or email us directly at support@shuttlesplit.com.",
    };
  }
}

"use server";

import { Resend } from "resend";
import * as z from "zod";
import { headers } from "next/headers";

import { isWithinRateLimit } from "@/lib/rate-limit";
import EmailTemplate from "@/emails/EmailTemplate";

const ContactFormSchema = z.object({
  fullname: z.string().min(1),
  email: z.email().min(1),
  message: z.string().min(1),
});

const getClientIp = async () => {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
};

export async function sendEmail(data: z.infer<typeof ContactFormSchema>) {
  const apiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  if (!apiKey || !contactEmail) {
    console.error("Missing RESEND_API_KEY or NEXT_PUBLIC_CONTACT_EMAIL environment variable");
    return {
      success: false,
      message: "Server configuration error. Please try again later.",
    };
  }

  const parsed = ContactFormSchema.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid form data",
    };
  }

  if (!(await isWithinRateLimit(await getClientIp()))) {
    return {
      success: false,
      message: "Too many messages. Please try again later.",
    };
  }

  const { fullname, email, message } = parsed.data;

  try {
    const resend = new Resend(apiKey);

    // Resend reports API errors in the result instead of throwing
    const { error } = await resend.emails.send({
      from: "Portfolio <wojciechwnek@resend.dev>",
      to: [contactEmail],
      subject: `New message from ${fullname}`,
      replyTo: email,
      react: EmailTemplate({
        fullname,
        email,
        message,
      }),
    });

    if (error) throw error;

    return {
      success: true,
      message: "Message sent successfully!",
    };
  } catch (error) {
    console.error("Failed to send contact email", error);
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

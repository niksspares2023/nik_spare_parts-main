"use server";

import EmailTemplates from "@/emails/email-templates";
import { auth } from "@/lib/auth";
import { getFromAddress, sendEmail } from "@/lib/resend";
import { render } from "@react-email/render";

interface SendEmailProps {
  to: string;
  subject: string;
  meta: {
    description: string;
    link: string;
    companyName?: string;
    logoUrl?: string;
    buttonText?: string;
  };
}

async function sendTemplateEmail({ to, subject, meta }: SendEmailProps) {
  try {
    const html = await render(
      EmailTemplates({
        subject,
        description: meta.description,
        link: meta.link,
        companyName: meta.companyName,
        logoUrl: meta.logoUrl,
        buttonText: meta.buttonText,
      }),
    );

    const data = await sendEmail({
      from: getFromAddress(),
      to,
      subject,
      html,
    });

    return { success: true, message: "Email sent successfully", data };
  } catch (error: any) {
    console.error("[resend] template email failed", {
      to,
      subject,
      error,
    });

    return {
      success: false,
      message: error?.message ?? "Failed to send email",
    };
  }
}

export async function sendVerificationEmail({
  props,
}: {
  props: SendEmailProps;
}) {
  return sendTemplateEmail(props);
}

export async function sendResetPasswordEmail({
  props,
}: {
  props: SendEmailProps;
}) {
  return sendTemplateEmail(props);
}

export async function signUpEmailAction(formData: FormData) {
  const name = String(formData.get("name"));
  if (!name) return { error: "Please enter your name" };

  const email = String(formData.get("email"));
  if (!email) return { error: "Please enter your email" };

  const password = String(formData.get("password"));
  if (!password) return { error: "Please enter your password" };

  try {
    await auth.api.signUpEmail({
      body: {
        name,
        email,
        password,
      },
    });
    return { success: true, message: "Registration successful" };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

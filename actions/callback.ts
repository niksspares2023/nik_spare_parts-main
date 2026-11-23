"use server";

import { render } from "@react-email/render";
import EmailTemplates from "@/emails/email-templates";
import z from "zod";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/resend";

const callbackSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .email("Invalid email address")
    .max(100, "Email must be less than 100 characters"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 characters")
    .max(20, "Phone number must be less than 20 characters"),
  ownerType: z.enum(["showroom", "machine"], {
    message: "Please select your type",
  }),
  location: z
    .string()
    .min(2, "Location must be at least 2 characters")
    .max(200, "Location must be less than 200 characters"),
});

type ActionResponse<T = any> = {
  success: boolean;
  message: string;
  data?: T;
};

export async function createCallback(
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const validatedFields = callbackSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      ownerType: formData.get("ownerType"),
      location: formData.get("location"),
    });

    if (!validatedFields.success) {
      const errors = validatedFields.error.flatten().fieldErrors;
      return {
        success: false,
        message:
          errors.name?.[0] ||
          errors.email?.[0] ||
          errors.phone?.[0] ||
          errors.ownerType?.[0] ||
          errors.location?.[0] ||
          "Invalid fields",
      };
    }

    const { name, email, phone, ownerType, location } = validatedFields.data;

    await prisma.contact.create({
      data: {
        name,
        email,
        phone,
        message: `Callback Request — Owner Type: ${ownerType}, Location: ${location}`,
      },
    });

    const ownerLabel =
      ownerType === "showroom" ? "Showroom Owner" : "Machine Owner";
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    const sendAdminMail = async () => {
      const adminEmails = process.env.ADMIN_EMAILS;
      if (!adminEmails) return;
      try {
        await sendEmail({
          from: process.env.RESEND_FROM_EMAIL!,
          to: adminEmails,
          replyTo: email,
          subject: `Callback Request from ${name}`,
          html: await render(
            EmailTemplates({
              subject: "New Callback Request",
              description: `${name} (${email}, ${phone}) — ${ownerLabel} from ${location}.`,
              link: `${baseUrl}/dashboard/contacts`,
              companyName: "Nikspares",
              logoUrl:
                "https://i3n2q6oio4.ufs.sh/f/9RRQAuF85BqhkcN2vz54in16hDwX0LQcJfqCbsAtogY3y9ZO",
              buttonText: "View Requests",
            }),
          ),
        });
      } catch (mailError) {
        console.error("CALLBACK_ADMIN_EMAIL_ERROR", mailError);
      }
    };

    await sendAdminMail();

    return {
      success: true,
      message: "We've received your request. We'll call you back shortly!",
    };
  } catch (error) {
    console.error("CREATE_CALLBACK_ERROR", error);
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

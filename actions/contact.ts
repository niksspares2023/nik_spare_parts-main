"use server";

import { sendEmail } from "@/lib/resend";
import { render } from "@react-email/render";
import EmailTemplates from "@/emails/email-templates";
import { prisma } from "@/lib/prisma";
import z from "zod";

const contactSchema = z.object({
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
    .max(20, "Phone number must be less than 20 characters")
    .optional(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
});

type ActionResponse<T = any> = {
  success: boolean;
  message: string;
  data?: T;
};

export async function createContact(
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const validatedFields = contactSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    });

    if (!validatedFields.success) {
      return {
        success: false,
        message:
          validatedFields.error.flatten().fieldErrors.name?.[0] ||
          validatedFields.error.flatten().fieldErrors.email?.[0] ||
          validatedFields.error.flatten().fieldErrors.phone?.[0] ||
          validatedFields.error.flatten().fieldErrors.message?.[0] ||
          "Invalid fields",
      };
    }

    const { name, email, phone, message } = validatedFields.data;

    const contact = await prisma.contact.create({
      data: {
        name,
        email,
        phone: phone || "",
        message,
      },
    });

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    const sendAdminMail = async () => {
      const adminEmails = process.env.ADMIN_EMAILS;
      if (!adminEmails) return;
      try {
        await sendEmail({
          from: process.env.RESEND_FROM_EMAIL!,
          to: adminEmails,
          replyTo: email,
          subject: `New Contact Message from ${name}`,
          html: await render(
            EmailTemplates({
              subject: "New Contact Message",
              description: `${name} (${email}${phone ? `, ${phone}` : ""}) sent: "${message}"`,
              link: `${baseUrl}/dashboard/contacts`,
              companyName: "Nikspares",
              logoUrl:
                "https://i3n2q6oio4.ufs.sh/f/9RRQAuF85BqhkcN2vz54in16hDwX0LQcJfqCbsAtogY3y9ZO",
              buttonText: "View Message",
            }),
          ),
        });
      } catch (mailError) {
        console.error("CONTACT_ADMIN_EMAIL_ERROR", mailError);
      }
    };

    await sendAdminMail();

    return {
      success: true,
      message: "Thank you for your message! We'll get back to you soon.",
      data: contact,
    };
  } catch (error) {
    console.error("CREATE_CONTACT_ERROR", error);

    return {
      success: false,
      message: "Something went wrong while sending your message",
    };
  }
}

export async function getContacts() {
  try {
    const result = await prisma.contact.findMany({
      orderBy: { createdAt: "desc" },
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("GET_CONTACTS_ERROR", error);
    return {
      success: false,
      message: "Failed to fetch contacts",
      data: [],
    };
  }
}

export async function deleteContact(id: string): Promise<ActionResponse> {
  try {
    await prisma.contact.delete({
      where: {
        id,
      },
    });

    return {
      success: true,
      message: "Contact deleted successfully",
    };
  } catch (error) {
    console.error("DELETE_CONTACT_ERROR", error);
    return {
      success: false,
      message: "Failed to delete contact",
    };
  }
}

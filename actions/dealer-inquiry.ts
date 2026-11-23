"use server";

import { render } from "@react-email/render";
import EmailTemplates from "@/emails/email-templates";
import { prisma } from "@/lib/prisma";
import z from "zod";
import { sendEmail } from "@/lib/resend";

const dealerSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(100),
  businessName: z
    .string()
    .min(2, "Business name must be at least 2 characters")
    .max(200),
  businessType: z.string().min(1, "Please select a business type"),
  productCategory: z.string().min(1, "Please select a product category"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 characters")
    .max(20),
  email: z.string().email("Invalid email address").max(100),
  location: z
    .string()
    .min(2, "Location must be at least 2 characters")
    .max(200),
  monthlySalesVolume: z.string().min(1, "Please select monthly sales volume"),
  preferredContact: z.string().min(1, "Please select preferred contact method"),
});

type ActionResponse<T = any> = {
  success: boolean;
  message: string;
  data?: T;
};

export async function createDealerInquiry(
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const validatedFields = dealerSchema.safeParse({
      fullName: formData.get("fullName"),
      businessName: formData.get("businessName"),
      businessType: formData.get("businessType"),
      productCategory: formData.get("productCategory"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      location: formData.get("location"),
      monthlySalesVolume: formData.get("monthlySalesVolume"),
      preferredContact: formData.get("preferredContact"),
    });

    if (!validatedFields.success) {
      const fieldErrors = validatedFields.error.flatten().fieldErrors;
      const firstError =
        fieldErrors.fullName?.[0] ||
        fieldErrors.businessName?.[0] ||
        fieldErrors.businessType?.[0] ||
        fieldErrors.productCategory?.[0] ||
        fieldErrors.phone?.[0] ||
        fieldErrors.email?.[0] ||
        fieldErrors.location?.[0] ||
        fieldErrors.monthlySalesVolume?.[0] ||
        fieldErrors.preferredContact?.[0] ||
        "Invalid fields";
      return { success: false, message: firstError };
    }

    const data = validatedFields.data;

    const inquiry = await prisma.dealerInquiry.create({
      data: {
        fullName: data.fullName,
        businessName: data.businessName,
        businessType: data.businessType,
        productCategory: data.productCategory,
        phone: data.phone,
        email: data.email,
        location: data.location,
        monthlySalesVolume: data.monthlySalesVolume,
        preferredContact: data.preferredContact,
      },
    });

    const baseUrl = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";

    const sendAdminMail = async () => {
      const adminEmails = process.env.ADMIN_EMAILS;
      if (!adminEmails) return;
      try {
        const details = [
          `Name: ${data.fullName}`,
          `Business: ${data.businessName}`,
          `Type: ${data.businessType}`,
          `Category: ${data.productCategory}`,
          `Phone: ${data.phone}`,
          `Email: ${data.email}`,
          `Location: ${data.location}`,
          `Volume: ${data.monthlySalesVolume}`,
          `Contact Method: ${data.preferredContact}`,
        ].join("\n");

        await sendEmail({
          from: process.env.RESEND_FROM_EMAIL!,
          to: adminEmails,
          replyTo: data.email,
          subject: `New Dealer Inquiry from ${data.fullName} - ${data.businessName}`,
          html: await render(
            EmailTemplates({
              subject: "New Dealer Application",
              description: details,
              link: `${baseUrl}/dashboard/dealer-inquiries`,
              companyName: "Nikspares",
              logoUrl:
                "https://i3n2q6oio4.ufs.sh/f/9RRQAuF85BqhkcN2vz54in16hDwX0LQcJfqCbsAtogY3y9ZO",
              buttonText: "View Inquiry",
            }),
          ),
        });
      } catch (mailError) {
        console.error("DEALER_ADMIN_EMAIL_ERROR", mailError);
      }
    };

    await sendAdminMail();

    return {
      success: true,
      message:
        "Thank you for your interest! Our team will get back to you within 24 hours.",
      data: inquiry,
    };
  } catch (error) {
    console.error("CREATE_DEALER_INQUIRY_ERROR", error);
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export async function getDealerInquiries() {
  try {
    const result = await prisma.dealerInquiry.findMany({
      orderBy: { createdAt: "desc" },
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("GET_DEALER_INQUIRIES_ERROR", error);
    return { success: false, message: "Failed to fetch inquiries", data: [] };
  }
}

export async function deleteDealerInquiry(id: string): Promise<ActionResponse> {
  try {
    await prisma.dealerInquiry.delete({ where: { id } });
    return { success: true, message: "Inquiry deleted successfully" };
  } catch (error) {
    console.error("DELETE_DEALER_INQUIRY_ERROR", error);
    return { success: false, message: "Failed to delete inquiry" };
  }
}

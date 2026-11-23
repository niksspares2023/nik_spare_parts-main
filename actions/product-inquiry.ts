"use server";

import { render } from "@react-email/render";
import EmailTemplates from "@/emails/email-templates";
import { prisma } from "@/lib/prisma";
import z from "zod";
import { sendEmail } from "@/lib/resend";

const productInquirySchema = z.object({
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
  stock: z.coerce.number().int().min(1, "Quantity must be at least 1"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
  productId: z.string().min(1, "Product is required"),
});

type ActionResponse<T = any> = {
  success: boolean;
  message: string;
  data?: T;
};

export async function createProductInquiry(
  formData: FormData,
): Promise<ActionResponse> {
  try {
    const validatedFields = productInquirySchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      stock: formData.get("stock"),
      message: formData.get("message"),
      productId: formData.get("productId"),
    });

    if (!validatedFields.success) {
      const errors = validatedFields.error.flatten().fieldErrors;
      return {
        success: false,
        message:
          errors.name?.[0] ||
          errors.email?.[0] ||
          errors.phone?.[0] ||
          errors.stock?.[0] ||
          errors.message?.[0] ||
          errors.productId?.[0] ||
          "Invalid fields",
      };
    }

    const { name, email, phone, stock, message, productId } =
      validatedFields.data;

    const inquiry = await prisma.productInquery.create({
      data: {
        name,
        email,
        phone,
        stock,
        message,
        productId,
      },
    });

    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { name: true, slug: true },
    });

    const baseUrl = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
    const productLink = product
      ? `${baseUrl}/products/${product.slug}`
      : baseUrl;

    const adminEmails = process.env.ADMIN_EMAILS ?? "";

    const sendAdminMail = async () => {
      if (!adminEmails) return;
      try {
        await sendEmail({
          from: process.env.RESEND_FROM_EMAIL!,
          to: adminEmails,
          replyTo: email,
          subject: `New Inquiry: ${product?.name ?? "Unknown Product"}`,
          html: await render(
            EmailTemplates({
              subject: "New Product Inquiry Received",
              description: `${name} (${email}, ${phone}) is interested in "${product?.name ?? "Unknown"}" — Quantity: ${stock}. Message: "${message}"`,
              link: `${baseUrl}/dashboard/product-inquiry`,
              companyName: "Nikspares",
              logoUrl:
                "https://i3n2q6oio4.ufs.sh/f/9RRQAuF85BqhkcN2vz54in16hDwX0LQcJfqCbsAtogY3y9ZO",
              buttonText: "View Inquiry",
            }),
          ),
        });
      } catch (mailError) {
        console.error("ADMIN_INQUIRY_EMAIL_ERROR", mailError);
      }
    };

    const sendCustomerMail = async () => {
      try {
        await sendEmail({
          from: process.env.RESEND_FROM_EMAIL!,
          to: email,
          subject: `We received your inquiry about ${product?.name ?? "the product"}`,
          html: await render(
            EmailTemplates({
              subject: "Thank you for your inquiry",
              description: `Hi ${name}, thank you for reaching out! We have received your inquiry about "${product?.name ?? "the product"}" (Qty: ${stock}) and our team will get back to you shortly.`,
              link: productLink,
              companyName: "Nikspares",
              logoUrl:
                "https://i3n2q6oio4.ufs.sh/f/9RRQAuF85BqhkcN2vz54in16hDwX0LQcJfqCbsAtogY3y9ZO",
              buttonText: "View Product",
            }),
          ),
        });
      } catch (mailError) {
        console.error("CUSTOMER_INQUIRY_EMAIL_ERROR", mailError);
      }
    };

    await Promise.all([sendAdminMail(), sendCustomerMail()]);

    return {
      success: true,
      message: "Inquiry submitted! We'll get back to you shortly.",
      data: inquiry,
    };
  } catch (error) {
    console.error("CREATE_PRODUCT_INQUIRY_ERROR", error);
    return {
      success: false,
      message: "Something went wrong while submitting your inquiry",
    };
  }
}

export async function getProductInquiries() {
  try {
    const result = await prisma.productInquery.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        product: {
          select: { name: true, partNumber: true, slug: true },
        },
      },
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("GET_PRODUCT_INQUIRIES_ERROR", error);
    return { success: false, message: "Failed to fetch inquiries", data: [] };
  }
}

export async function deleteProductInquiry(
  id: string,
): Promise<ActionResponse> {
  try {
    await prisma.productInquery.delete({ where: { id } });
    return { success: true, message: "Inquiry deleted successfully" };
  } catch (error) {
    console.error("DELETE_PRODUCT_INQUIRY_ERROR", error);
    return { success: false, message: "Failed to delete inquiry" };
  }
}

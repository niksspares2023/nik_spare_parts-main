"use server";

import { prisma } from "@/lib/prisma";
import z from "zod";

const productSchema = z.object({
  name: z
    .string()
    .min(3, "Product name must be at least 3 chars long")
    .max(80, "Product name can't be more than 80 chars long"),
  partNumber: z.string().min(1, "Part number is required"),
  JCBPartNumber: z.string().min(1, "JCB part number is required"),
  OEMPartNumber: z.string().min(1, "OEM part number is required"),
  description: z.string().min(10, "Description must be at least 10 chars long"),
  categoryId: z.string().min(1, "Category is required"),
  inStock: z.boolean().default(true),
});

type ActionResponse<T = null> = {
  success: boolean;
  message: string;
  data?: T;
};

export async function getProducts() {
  try {
    const result = await prisma.product.findMany({
      orderBy: { name: "asc" },
      include: { image: true, category: true },
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("GET_PRODUCTS_ERROR", error);
    return {
      success: false,
      message: "Failed to fetch products",
      data: [],
    };
  }
}

export async function getProductBySlug(slug: string) {
  try {
    const result = await prisma.product.findFirst({
      where: { slug },
      include: { image: true, category: true },
    });
    if (!result) {
      return { success: false, message: "Product not found", data: null };
    }
    return { success: true, data: result };
  } catch (error) {
    console.error("GET_PRODUCT_BY_SLUG_ERROR", error);
    return { success: false, message: "Failed to fetch product", data: null };
  }
}

export async function createProduct(data: {
  name: string;
  partNumber: string;
  JCBPartNumber: string;
  OEMPartNumber: string;
  description: string;
  categoryId: string;
  inStock?: boolean;
  mediaStorageId?: string | null;
}): Promise<ActionResponse> {
  try {
    const validatedFields = productSchema.safeParse(data);

    if (!validatedFields.success) {
      const fieldErrors = validatedFields.error.flatten().fieldErrors;
      const firstError =
        Object.values(fieldErrors).flat().at(0) || "Invalid fields";
      return { success: false, message: firstError };
    }

    const {
      name,
      partNumber,
      JCBPartNumber,
      OEMPartNumber,
      description,
      categoryId,
      inStock,
    } = validatedFields.data;

    const existingPartNumber = await prisma.product.findUnique({
      where: { partNumber },
    });

    if (existingPartNumber) {
      return { success: false, message: "Part number already exists" };
    }

    const slug = `${name}-${partNumber}`
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-") // convert non-alphanumeric chars to "-"
      .replace(/^-+|-+$/g, ""); // remove leading/trailing "-"

    await prisma.product.create({
      data: {
        name,
        slug,
        partNumber,
        JCBPartNumber,
        OEMPartNumber,
        description,
        categoryId,
        inStock,
        ...(data.mediaStorageId && { mediaStorageId: data.mediaStorageId }),
      },
    });

    return { success: true, message: "Product created successfully" };
  } catch (error) {
    console.error("CREATE_PRODUCT_ERROR", error);
    return { success: false, message: "Something went wrong" };
  }
}

export async function updateProduct(
  id: string,
  data: {
    name: string;
    partNumber: string;
    JCBPartNumber: string;
    OEMPartNumber: string;
    description: string;
    categoryId: string;
    inStock?: boolean;
    mediaStorageId?: string | null;
  },
): Promise<ActionResponse> {
  try {
    const validatedFields = productSchema.safeParse(data);

    if (!validatedFields.success) {
      const fieldErrors = validatedFields.error.flatten().fieldErrors;
      const firstError =
        Object.values(fieldErrors).flat().at(0) || "Invalid fields";
      return { success: false, message: firstError };
    }

    const {
      name,
      partNumber,
      JCBPartNumber,
      OEMPartNumber,
      description,
      categoryId,
      inStock,
    } = validatedFields.data;

    const existing = await prisma.product.findUnique({
      where: { partNumber },
    });

    if (existing && existing.id !== id) {
      return { success: false, message: "Part number already exists" };
    }

    const slug = `${name}-${partNumber}`
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-") // convert non-alphanumeric chars to "-"
      .replace(/^-+|-+$/g, ""); // remove leading/trailing "-"

    await prisma.product.update({
      where: { id },
      data: {
        name,
        slug,
        partNumber,
        JCBPartNumber,
        OEMPartNumber,
        description,
        categoryId,
        inStock,
        ...(data.mediaStorageId !== undefined
          ? { mediaStorageId: data.mediaStorageId }
          : {}),
      },
    });

    return { success: true, message: "Product updated successfully" };
  } catch (error) {
    console.error("UPDATE_PRODUCT_ERROR", error);
    return { success: false, message: "Failed to update product" };
  }
}

export async function deleteProduct(id: string): Promise<ActionResponse> {
  try {
    await prisma.product.delete({ where: { id } });
    return { success: true, message: "Product deleted successfully" };
  } catch (error) {
    console.error("DELETE_PRODUCT_ERROR", error);
    return { success: false, message: "Failed to delete product" };
  }
}

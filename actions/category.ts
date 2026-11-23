"use server";

import { prisma } from "@/lib/prisma";
import z from "zod";

const categorySchema = z.object({
  name: z
    .string()
    .min(3, "category name must be atleast 3 chars long")
    .max(40, "category name can't be more than 40 chars long"),
});

type ActionResponse<T = null> = {
  success: boolean;
  message: string;
  data?: T;
};

export async function getCategory() {
  try {
    const result = await prisma.category.findMany({
      orderBy: { name: "asc" },

      include: { image: true, products: true },
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("GET_CATEGORY_ERROR", error);
    return {
      success: false,
      message: "Failed to fetch categories",
      data: [],
    };
  }
}

export async function createCategory(data: {
  name: string;
  mediaStorageId?: string | null;
}): Promise<ActionResponse> {
  try {
    const validateField = categorySchema.safeParse(data);

    if (!validateField.success) {
      return {
        success: false,
        message:
          validateField.error.flatten().fieldErrors.name?.[0] ||
          "Invalid fields",
      };
    }

    const { name } = validateField.data;

    const existingCategory = await prisma.category.findFirst({
      where: {
        name: {
          equals: name,
          mode: "insensitive",
        },
      },
    });

    if (existingCategory) {
      return {
        success: false,
        message: "Category already exists",
      };
    }

    await prisma.category.create({
      data: {
        name,
        slug: name.toLowerCase().trim().split(" ").join("-"),
        ...(data.mediaStorageId && { mediaStorageId: data.mediaStorageId }),
      },
    });

    return {
      success: true,
      message: "Category created successfully",
    };
  } catch (error) {
    console.error("CREATE_CATEGORY_ERROR", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
}

export async function updateCategory(
  id: string,
  data: { name: string; mediaStorageId?: string | null },
): Promise<ActionResponse> {
  try {
    const validatedFields = categorySchema.safeParse(data);

    if (!validatedFields.success) {
      return {
        success: false,
        message:
          validatedFields.error.flatten().fieldErrors.name?.[0] ||
          "Invalid fields",
      };
    }

    const { name } = validatedFields.data;

    await prisma.category.update({
      where: {
        id,
      },
      data: {
        name,
        slug: name.toLowerCase().trim().split(" ").join("-"),
        ...(data.mediaStorageId !== undefined
          ? { mediaStorageId: data.mediaStorageId }
          : {}),
      },
    });

    return {
      success: true,
      message: "Category updated successfully",
    };
  } catch (error) {
    console.error("UPDATE_CATEGORY_ERROR", error);

    return {
      success: false,
      message: "Failed to update category",
    };
  }
}

export async function deleteCategory(id: string): Promise<ActionResponse> {
  try {
    await prisma.category.delete({
      where: {
        id,
      },
    });

    return {
      success: true,
      message: "Category deleted successfully",
    };
  } catch (error) {
    console.error("DELETE_CATEGORY_ERROR", error);

    return {
      success: false,
      message: "Failed to delete category",
    };
  }
}

export async function bulkCreateCategories(
  names: string[],
): Promise<ActionResponse<{ created: number; skipped: string[] }>> {
  try {
    const existing = await prisma.category.findMany({
      where: {
        name: { in: names, mode: "insensitive" },
      },
      select: { name: true },
    });

    const existingNames = new Set(existing.map((c) => c.name.toLowerCase()));

    const toCreate = names.filter(
      (n) => !existingNames.has(n.toLowerCase().trim()),
    );

    const skipped = names.filter((n) =>
      existingNames.has(n.toLowerCase().trim()),
    );

    if (toCreate.length === 0) {
      return {
        success: true,
        message: "All categories already exist",
        data: { created: 0, skipped },
      };
    }

    await prisma.category.createMany({
      data: toCreate.map((name) => ({
        name: name.trim(),
        slug: name
          .toLowerCase()
          .trim()
          .split(/\s+/)
          .join("-"),
      })),
    });

    return {
      success: true,
      message: `${toCreate.length} categor${toCreate.length === 1 ? "y" : "ies"} created successfully`,
      data: { created: toCreate.length, skipped },
    };
  } catch (error) {
    console.error("BULK_CREATE_CATEGORIES_ERROR", error);
    return {
      success: false,
      message: "Failed to bulk create categories",
    };
  }
}

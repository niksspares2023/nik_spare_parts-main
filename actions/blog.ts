"use server";

import { prisma } from "@/lib/prisma";
import z from "zod";

const blogSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 chars long")
    .max(200, "Title can't be more than 200 chars long"),
  excerpt: z.string().max(500, "Excerpt can't be more than 500 chars").optional().nullable(),
  content: z.string().min(10, "Content must be at least 10 chars long"),
  published: z.boolean().default(false),
});

type ActionResponse<T = null> = {
  success: boolean;
  message: string;
  data?: T;
};

export async function getBlogs() {
  try {
    const result = await prisma.blog.findMany({
      orderBy: { createdAt: "desc" },
      include: { image: true },
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("GET_BLOGS_ERROR", error);
    return {
      success: false,
      message: "Failed to fetch blogs",
      data: [],
    };
  }
}

export async function getPublishedBlogs() {
  try {
    const result = await prisma.blog.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      include: { image: true },
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("GET_PUBLISHED_BLOGS_ERROR", error);
    return { success: false, message: "Failed to fetch blogs", data: [] };
  }
}

export async function getBlogBySlug(slug: string) {
  try {
    const result = await prisma.blog.findFirst({
      where: { slug, published: true },
      include: { image: true },
    });
    if (!result) {
      return { success: false, message: "Blog not found", data: null };
    }
    return { success: true, data: result };
  } catch (error) {
    console.error("GET_BLOG_BY_SLUG_ERROR", error);
    return { success: false, message: "Failed to fetch blog", data: null };
  }
}

export async function createBlog(data: {
  title: string;
  excerpt?: string | null;
  content: string;
  published?: boolean;
  mediaStorageId?: string | null;
}): Promise<ActionResponse> {
  try {
    const validatedFields = blogSchema.safeParse(data);

    if (!validatedFields.success) {
      const fieldErrors = validatedFields.error.flatten().fieldErrors;
      const firstError =
        Object.values(fieldErrors).flat().at(0) || "Invalid fields";
      return { success: false, message: firstError };
    }

    const { title, excerpt, content, published } = validatedFields.data;

    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    await prisma.blog.create({
      data: {
        title,
        slug,
        excerpt,
        content,
        published,
        ...(data.mediaStorageId && { mediaStorageId: data.mediaStorageId }),
      },
    });

    return { success: true, message: "Blog created successfully" };
  } catch (error) {
    console.error("CREATE_BLOG_ERROR", error);
    return { success: false, message: "Something went wrong" };
  }
}

export async function updateBlog(
  id: string,
  data: {
    title: string;
    excerpt?: string | null;
    content: string;
    published?: boolean;
    mediaStorageId?: string | null;
  },
): Promise<ActionResponse> {
  try {
    const validatedFields = blogSchema.safeParse(data);

    if (!validatedFields.success) {
      const fieldErrors = validatedFields.error.flatten().fieldErrors;
      const firstError =
        Object.values(fieldErrors).flat().at(0) || "Invalid fields";
      return { success: false, message: firstError };
    }

    const { title, excerpt, content, published } = validatedFields.data;

    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    await prisma.blog.update({
      where: { id },
      data: {
        title,
        slug,
        excerpt,
        content,
        published,
        ...(data.mediaStorageId !== undefined
          ? { mediaStorageId: data.mediaStorageId }
          : {}),
      },
    });

    return { success: true, message: "Blog updated successfully" };
  } catch (error) {
    console.error("UPDATE_BLOG_ERROR", error);
    return { success: false, message: "Failed to update blog" };
  }
}

export async function deleteBlog(id: string): Promise<ActionResponse> {
  try {
    await prisma.blog.delete({ where: { id } });
    return { success: true, message: "Blog deleted successfully" };
  } catch (error) {
    console.error("DELETE_BLOG_ERROR", error);
    return { success: false, message: "Failed to delete blog" };
  }
}

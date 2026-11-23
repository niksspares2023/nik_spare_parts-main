"use server";

import { prisma } from "@/lib/prisma";
import { UTApi } from "uploadthing/server";

const utapi = new UTApi();
const STORAGE_LIMIT = 2 * 1024 * 1024 * 1024; // 2GB

export async function getMediaStats() {
  const media = await prisma.mediaStorage.findMany({
    orderBy: { createdAt: "desc" },
  });

  const totalSize = media.reduce((sum, m) => sum + m.size, 0);

  return {
    media: media.map((m) => ({
      ...m,
      createdAt: m.createdAt.toISOString(),
    })),
    totalSize,
    fileCount: media.length,
    storageLimit: STORAGE_LIMIT,
  };
}

export async function deleteMediaFile(key: string) {
  try {
    await utapi.deleteFiles(key);
    await prisma.mediaStorage.delete({ where: { key } });
    return { success: true };
  } catch (error) {
    console.error("Failed to delete media:", error);
    return { success: false, message: "Failed to delete file" };
  }
}

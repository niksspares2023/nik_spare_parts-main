"use server";

import { prisma } from "@/lib/prisma";

export async function getLoginLogs() {
  try {
    const logs = await prisma.session.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });
    return { success: true, data: JSON.parse(JSON.stringify(logs)) };
  } catch (error) {
    console.error("GET_LOGIN_LOGS_ERROR", error);
    return { success: false, message: "Failed to fetch login logs", data: [] };
  }
}

export async function deleteLoginLog(id: string) {
  try {
    await prisma.session.delete({ where: { id } });
    return { success: true, message: "Login log deleted successfully" };
  } catch (error) {
    console.error("DELETE_LOGIN_LOG_ERROR", error);
    return { success: false, message: "Failed to delete login log" };
  }
}

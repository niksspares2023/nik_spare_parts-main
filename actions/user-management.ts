"use server";

import { Role } from "@/lib/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { getFromAddress, sendEmail } from "@/lib/resend";

export async function getUsers() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
    });
    return { success: true, data: users };
  } catch (error) {
    console.error("GET_USERS_ERROR", error);
    return { success: false, message: "Failed to fetch users", data: [] };
  }
}

export async function updateUserRole(userId: string, newRole: Role) {
  try {
    const targetUser = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!targetUser) {
      return {
        success: false,
        message: "User not found",
      };
    }

    if (targetUser.role === "SUPERADMIN") {
      return {
        success: false,
        message: "Cannot modify SUPERADMIN role",
      };
    }

    const user = await prisma.user.update({
      where: {
        id: userId,
      },

      data: {
        role: newRole,
      },
    });

    return {
      success: true,
      message: "Role updated successfully",
      user,
    };
  } catch {
    return {
      success: false,
      message: "Failed to update role",
    };
  }
}

export async function deleteUser(userId: string) {
  try {
    const targetUser = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!targetUser) {
      return {
        success: false,
        message: "User not found",
      };
    }

    if (targetUser.role === "SUPERADMIN") {
      return {
        success: false,
        message: "Cannot Delete SUPERADMIN role!",
      };
    }

    await prisma.user.delete({
      where: {
        id: userId,
      },
    });

    return {
      success: true,
      message: "User deleted successfully",
    };
  } catch {
    return {
      success: false,
      message: "Failed to delete user",
    };
  }
}

export async function toggleUserAccess(userId: string, hasAccess: boolean) {
  try {
    const targetUser = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!targetUser) {
      return {
        success: false,
        message: "User not found",
      };
    }

    if (targetUser.role === "SUPERADMIN") {
      return {
        success: false,
        message: "Cannot modify SUPERADMIN access",
      };
    }

    const user = await prisma.user.update({
      where: {
        id: userId,
      },

      data: {
        hasAccess,
      },
    });

    if (hasAccess) {
      await sendEmail({
        from: getFromAddress(),
        to: user.email,
        subject: "Access Granted to Nikspares Portal",
        html: `
          <h1>Access Granted</h1>
          <p>Hello ${user.name},</p>
          <p>Your access to the Nikspares portal has been granted.</p>
          <p>Please visit the portal and log in to get started.</p>
          <p>
            <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/login"
               style="display: inline-block; padding: 12px 24px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 6px;">
              Log In to Portal
            </a>
          </p>
        `,
      });
    }

    return {
      success: true,
      message: `User access ${hasAccess ? "enabled" : "disabled"} successfully`,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || "Failed to toggle user access",
    };
  }
}

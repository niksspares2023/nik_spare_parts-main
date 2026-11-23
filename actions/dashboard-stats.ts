"use server";

import { prisma } from "@/lib/prisma";

export async function getDashboardStats() {
  try {
    const [
      productCount,
      categoryCount,
      contactCount,
      inquiryCount,
      userCount,
      inStockCount,
      outOfStockCount,
      recentContacts,
      recentInquiries,
      recentProducts,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.category.count(),
      prisma.contact.count(),
      prisma.productInquery.count(),
      prisma.user.count(),
      prisma.product.count({ where: { inStock: true } }),
      prisma.product.count({ where: { inStock: false } }),
      prisma.contact.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: { id: true, name: true, email: true, message: true, createdAt: true },
      }),
      prisma.productInquery.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        include: {
          product: { select: { name: true, partNumber: true } },
        },
      }),
      prisma.product.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: { id: true, name: true, partNumber: true, inStock: true, createdAt: true },
      }),
    ]);

    return {
      success: true as const,
      data: {
        productCount,
        categoryCount,
        contactCount,
        inquiryCount,
        userCount,
        inStockCount,
        outOfStockCount,
        recentContacts,
        recentInquiries,
        recentProducts,
      },
    };
  } catch (error) {
    console.error("GET_DASHBOARD_STATS_ERROR", error);
    return { success: false as const, message: "Failed to load dashboard stats" };
  }
}

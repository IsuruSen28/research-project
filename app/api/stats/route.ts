import { prisma } from "@/lib/providers/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [totalProducts, totalCategories, totalBrands] = await Promise.all([
      prisma.product.count(),
      prisma.category.count(),
      prisma.brand.count(),
    ]);

    return NextResponse.json({
      totalProducts,
      totalCategories,
      totalBrands,
    });
  } catch (error) {
    console.error("Failed to fetch stats:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch stats!",
      },
      {
        status: 500,
      }
    );
  }
}

import { auth } from "@/auth";
import { prisma } from "@/lib/providers/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [user, orderCount, recentOrders] = await Promise.all([
      prisma.user.findUnique({
        where: { id: session.user.id },
        select: {
          name: true,
          email: true,
          role: true,
          createdAt: true,
        },
      }),
      prisma.order.count({
        where: { userId: session.user.id },
      }),
      prisma.order.findMany({
        where: { userId: session.user.id },
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          items: {
            take: 2,
            select: {
              id: true,
            },
          },
        },
      }),
    ]);

    return NextResponse.json({
      user,
      orderCount,
      recentOrders,
    });
  } catch (error) {
    console.error("Failed to fetch user data:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch user data!",
      },
      {
        status: 500,
      }
    );
  }
}

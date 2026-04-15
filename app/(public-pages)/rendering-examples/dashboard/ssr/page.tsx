import { Button } from "@/components/ui/button";
import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/providers/prisma";

// Authenticated Dashboard Page - SSR Version
// Requires authentication, fetches user data on server
// Note: With cacheComponents enabled, dynamic export is not compatible

async function getUserData(userId: string) {
  try {
    const [user, orderCount, recentOrders] = await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: {
          name: true,
          email: true,
          role: true,
          createdAt: true,
        },
      }),
      prisma.order.count({
        where: { userId },
      }),
      prisma.order.findMany({
        where: { userId },
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          items: {
            take: 2,
          },
        },
      }),
    ]);

    return {
      user,
      orderCount,
      recentOrders,
    };
  } catch (error) {
    console.error("Error fetching user data:", error);
    return {
      user: null,
      orderCount: 0,
      recentOrders: [],
    };
  }
}

export default async function DashboardSSRPage() {
  const session = await auth();
  const renderTime = new Date().toISOString();

  if (!session?.user) {
    redirect("/login");
  }

  const { user, orderCount, recentOrders } = await getUserData(session.user.id);

  if (!user) {
    return (
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-700">
          User not found
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-blue-700">
          SSR - Authenticated Dashboard
        </p>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-3xl font-bold text-slate-900">
            Dashboard
          </h1>
          <Button variant="outline" asChild>
            <Link href="/rendering-examples">Back to Examples</Link>
          </Button>
        </div>
        <p className="max-w-3xl text-base text-slate-700">
          Welcome back! This dashboard is server-rendered with your personal
          data fetched securely on the server.
        </p>
      </header>

      {/* User Info Card */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-6">
        <h2 className="mb-4 text-xl font-semibold text-slate-900">
          Account Information
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-slate-600">Name</p>
            <p className="text-lg font-medium text-slate-900">
              {user.name || "Not set"}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Email</p>
            <p className="text-lg font-medium text-slate-900">{user.email}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Role</p>
            <p className="text-lg font-medium text-slate-900">{user.role}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Member Since</p>
            <p className="text-lg font-medium text-slate-900">
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-600">Total Orders</p>
          <p className="mt-2 text-3xl font-bold text-blue-600">{orderCount}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-600">Account Status</p>
          <p className="mt-2 text-3xl font-bold text-green-600">Active</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-600">Recent Activity</p>
          <p className="mt-2 text-3xl font-bold text-purple-600">
            {recentOrders.length}
          </p>
        </div>
      </div>

      {/* Recent Orders */}
      {recentOrders.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Recent Orders</h2>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">
                      Order #{order.id.slice(0, 8)}
                    </p>
                    <p className="text-sm text-slate-600">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">
                      ${parseFloat(order.total.toString()).toFixed(2)}
                    </p>
                    <p className="text-sm text-slate-600">{order.status}</p>
                  </div>
                </div>
                {order.items.length > 0 && (
                  <p className="mt-2 text-sm text-slate-500">
                    {order.items.length} item(s)
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Server-Side Rendering (SSR)</li>
          <li>Rendered at: {renderTime}</li>
          <li>Authentication: Verified on server</li>
          <li>User ID: {session.user.id}</li>
          <li>Cache: Disabled (force-dynamic)</li>
        </ul>
      </section>
    </main>
  );
}

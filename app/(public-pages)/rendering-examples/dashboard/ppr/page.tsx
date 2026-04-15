import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/providers/prisma";

// Authenticated Dashboard Page - PPR Version
// Static shell prerendered, user data streamed
// Note: With cacheComponents enabled, PPR is available globally
// Note: revalidate export is not compatible with cacheComponents

// Static shell
const StaticShell = ({ userName }: { userName: string }) => {
  return (
    <header className="space-y-2">
      <p className="text-xs uppercase tracking-[0.25em] text-emerald-700">
        PPR - Authenticated Dashboard
      </p>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <Button variant="outline" asChild>
          <Link href="/rendering-examples">Back to Examples</Link>
        </Button>
      </div>
      <p className="max-w-3xl text-base text-slate-700">
        Welcome back, {userName}! The dashboard shell loads instantly, with
        your personal data streaming in.
      </p>
    </header>
  );
};

// Dynamic user data
const DynamicUserData = async ({ userId }: { userId: string }) => {
  await new Promise((resolve) => setTimeout(resolve, 200));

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

    if (!user) {
      return (
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-700">
          User not found
        </div>
      );
    }

    return (
      <>
        {/* User Info Card */}
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-6">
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
            <p className="mt-2 text-3xl font-bold text-emerald-600">
              {orderCount}
            </p>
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
      </>
    );
  } catch (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-700">
        Error loading user data
      </div>
    );
  }
};

export default async function DashboardPPRPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const userName = session.user.name || "User";

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <StaticShell userName={userName} />

      <Suspense
        fallback={
          <>
            <div className="animate-pulse rounded-lg border border-slate-200 bg-slate-100 p-6">
              <div className="h-6 w-48 bg-slate-200 rounded mb-4"></div>
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-16 bg-slate-200 rounded"></div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="animate-pulse rounded-lg border border-slate-200 bg-slate-100 p-6"
                >
                  <div className="h-4 w-24 bg-slate-200 rounded mb-2"></div>
                  <div className="h-8 w-16 bg-slate-200 rounded"></div>
                </div>
              ))}
            </div>
          </>
        }
      >
        <DynamicUserData userId={session.user.id} />
      </Suspense>

      <section className="rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Partial Prerendering (PPR)</li>
          <li>Static Shell: Prerendered at build time</li>
          <li>User Data: Streamed dynamically after authentication</li>
          <li>Revalidation: 60 seconds</li>
        </ul>
      </section>
    </main>
  );
}

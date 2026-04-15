"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

// Authenticated Dashboard Page - CSR Version
// Requires authentication, fetches user data on client
type UserData = {
  user: {
    name: string | null;
    email: string;
    role: string;
    createdAt: Date;
  } | null;
  orderCount: number;
  recentOrders: {
    id: string;
    total: number;
    status: string;
    createdAt: Date;
    items: { id: string }[];
  }[];
};

export default function DashboardCSRPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [renderTime, setRenderTime] = useState<string>("");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }

    if (status === "authenticated" && session?.user) {
      const fetchUserData = async () => {
        setLoading(true);
        try {
          const response = await fetch("/api/dashboard/user-data", {
            cache: "no-store",
          });
          if (response.ok) {
            const data = await response.json();
            setUserData(data);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        } finally {
          setLoading(false);
          setRenderTime(new Date().toISOString());
        }
      };

      fetchUserData();
    }
  }, [session, status, router]);

  if (status === "loading" || loading) {
    return (
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-64 bg-slate-200 rounded"></div>
          <div className="h-48 bg-slate-200 rounded"></div>
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-slate-200 rounded"></div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (!session?.user || !userData) {
    return (
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-700">
          Please log in to view your dashboard
        </div>
      </main>
    );
  }

  const { user, orderCount, recentOrders } = userData;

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
        <p className="text-xs uppercase tracking-[0.25em] text-amber-700">
          CSR - Authenticated Dashboard
        </p>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <Button variant="outline" asChild>
            <Link href="/rendering-examples">Back to Examples</Link>
          </Button>
        </div>
        <p className="max-w-3xl text-base text-slate-700">
          Welcome back! This dashboard loads your personal data on the client
          side after authentication.
        </p>
      </header>

      {/* User Info Card */}
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-6">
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
          <p className="mt-2 text-3xl font-bold text-amber-600">{orderCount}</p>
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
                      ${order.total.toFixed(2)}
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

      <section className="rounded-lg border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Client-Side Rendering (CSR)</li>
          <li>Rendered at: {renderTime || "Loading..."}</li>
          <li>Authentication: Verified on client</li>
          <li>User ID: {session.user.id}</li>
          <li>Data Fetched: After hydration via API call</li>
        </ul>
      </section>
    </main>
  );
}

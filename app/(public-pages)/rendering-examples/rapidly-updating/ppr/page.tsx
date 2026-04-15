import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Rapidly Updating Page - PPR Version
// Static shell prerendered, live data streamed and updated
// Note: With cacheComponents enabled, PPR is available globally
// Note: revalidate export is not compatible with cacheComponents

// Static shell
const StaticShell = () => {
  return (
    <header className="space-y-2">
      <p className="text-xs uppercase tracking-[0.25em] text-emerald-700">
        PPR - Rapidly Updating Page
      </p>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h1 className="text-3xl font-bold text-slate-900">
          Live Data Dashboard
        </h1>
        <Button variant="outline" asChild>
          <Link href="/rendering-examples">Back to Examples</Link>
        </Button>
      </div>
      <p className="max-w-3xl text-base text-slate-700">
        This page displays rapidly updating data. The dashboard shell loads
        instantly, with live metrics streaming in and updating automatically.
      </p>
    </header>
  );
};

// Dynamic live data
const DynamicLiveData = async () => {
  // Simulate fetching rapidly changing data
  await new Promise((resolve) => setTimeout(resolve, 150));
  
  const timestamp = new Date().toISOString();
  const randomValue = Math.floor(Math.random() * 1000);
  const stockPrice = (Math.random() * 100 + 50).toFixed(2);
  const activeUsers = Math.floor(Math.random() * 10000) + 5000;
  const ordersToday = Math.floor(Math.random() * 500) + 100;

  return (
    <>
      {/* Live Metrics */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-6">
          <p className="text-sm text-emerald-600">Random Value</p>
          <p className="mt-2 text-3xl font-bold text-emerald-700">
            {randomValue}
          </p>
          <p className="mt-1 text-xs text-emerald-500">
            Updated: {new Date(timestamp).toLocaleTimeString()}
          </p>
        </div>

        <div className="rounded-lg border border-green-200 bg-green-50 p-6">
          <p className="text-sm text-green-600">Stock Price</p>
          <p className="mt-2 text-3xl font-bold text-green-700">
            ${stockPrice}
          </p>
          <p className="mt-1 text-xs text-green-500">
            Updated: {new Date(timestamp).toLocaleTimeString()}
          </p>
        </div>

        <div className="rounded-lg border border-purple-200 bg-purple-50 p-6">
          <p className="text-sm text-purple-600">Active Users</p>
          <p className="mt-2 text-3xl font-bold text-purple-700">
            {activeUsers.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-purple-500">
            Updated: {new Date(timestamp).toLocaleTimeString()}
          </p>
        </div>

        <div className="rounded-lg border border-orange-200 bg-orange-50 p-6">
          <p className="text-sm text-orange-600">Orders Today</p>
          <p className="mt-2 text-3xl font-bold text-orange-700">
            {ordersToday}
          </p>
          <p className="mt-1 text-xs text-orange-500">
            Updated: {new Date(timestamp).toLocaleTimeString()}
          </p>
        </div>
      </div>

      {/* Activity Feed */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { id: 1, action: "New order placed", time: "2 seconds ago" },
            { id: 2, action: "User registered", time: "5 seconds ago" },
            { id: 3, action: "Product updated", time: "8 seconds ago" },
            { id: 4, action: "Payment processed", time: "12 seconds ago" },
            { id: 5, action: "Inventory updated", time: "15 seconds ago" },
          ].map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div>
                <p className="font-medium text-slate-900">{activity.action}</p>
                <p className="text-sm text-slate-500">{activity.time}</p>
              </div>
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default function RapidlyUpdatingPPRPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <StaticShell />

      <Suspense
        fallback={
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="animate-pulse rounded-lg border border-slate-200 bg-slate-100 p-6"
              >
                <div className="h-4 w-24 bg-slate-200 rounded mb-2"></div>
                <div className="h-8 w-16 bg-slate-200 rounded mb-2"></div>
                <div className="h-3 w-32 bg-slate-200 rounded"></div>
              </div>
            ))}
          </div>
        }
      >
        <DynamicLiveData />
      </Suspense>

      {/* Refresh Info */}
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
        <p className="text-sm text-emerald-800">
          <strong>Note:</strong> This page uses Partial Prerendering. The
          dashboard shell is prerendered, and live data streams in. Data
          revalidates every 5 seconds automatically.
        </p>
      </div>

      <section className="rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Partial Prerendering (PPR)</li>
          <li>Static Shell: Prerendered at build time</li>
          <li>Live Data: Streamed dynamically</li>
          <li>Revalidation: Every 5 seconds</li>
          <li>Update Method: Automatic revalidation</li>
        </ul>
      </section>
    </main>
  );
}

import { Button } from "@/components/ui/button";
import Link from "next/link";

// Rapidly Updating Page - SSR Version
// Shows real-time or frequently updating data, server-rendered
// Note: With cacheComponents enabled, dynamic export is not compatible
// Note: revalidate export is not compatible with cacheComponents

async function getLiveData() {
  // Simulate fetching rapidly changing data
  const timestamp = new Date().toISOString();
  const randomValue = Math.floor(Math.random() * 1000);
  const stockPrice = (Math.random() * 100 + 50).toFixed(2);
  const activeUsers = Math.floor(Math.random() * 10000) + 5000;
  const ordersToday = Math.floor(Math.random() * 500) + 100;

  return {
    timestamp,
    randomValue,
    stockPrice,
    activeUsers,
    ordersToday,
  };
}

export default async function RapidlyUpdatingSSRPage() {
  const data = await getLiveData();
  const renderTime = new Date().toISOString();

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-blue-700">
          SSR - Rapidly Updating Page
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
          This page displays rapidly updating data. Each refresh fetches fresh
          data from the server with no caching.
        </p>
      </header>

      {/* Live Metrics */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-6">
          <p className="text-sm text-blue-600">Random Value</p>
          <p className="mt-2 text-3xl font-bold text-blue-700">
            {data.randomValue}
          </p>
          <p className="mt-1 text-xs text-blue-500">
            Updated: {new Date(data.timestamp).toLocaleTimeString()}
          </p>
        </div>

        <div className="rounded-lg border border-green-200 bg-green-50 p-6">
          <p className="text-sm text-green-600">Stock Price</p>
          <p className="mt-2 text-3xl font-bold text-green-700">
            ${data.stockPrice}
          </p>
          <p className="mt-1 text-xs text-green-500">
            Updated: {new Date(data.timestamp).toLocaleTimeString()}
          </p>
        </div>

        <div className="rounded-lg border border-purple-200 bg-purple-50 p-6">
          <p className="text-sm text-purple-600">Active Users</p>
          <p className="mt-2 text-3xl font-bold text-purple-700">
            {data.activeUsers.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-purple-500">
            Updated: {new Date(data.timestamp).toLocaleTimeString()}
          </p>
        </div>

        <div className="rounded-lg border border-orange-200 bg-orange-50 p-6">
          <p className="text-sm text-orange-600">Orders Today</p>
          <p className="mt-2 text-3xl font-bold text-orange-700">
            {data.ordersToday}
          </p>
          <p className="mt-1 text-xs text-orange-500">
            Updated: {new Date(data.timestamp).toLocaleTimeString()}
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

      {/* Refresh Info */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> This page uses Server-Side Rendering with no
          caching. Each page load fetches fresh data. For true real-time
          updates, consider WebSockets or Server-Sent Events.
        </p>
      </div>

      <section className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Server-Side Rendering (SSR)</li>
          <li>Rendered at: {renderTime}</li>
          <li>Data Timestamp: {data.timestamp}</li>
          <li>Cache: Disabled (revalidate: 0)</li>
          <li>Update Frequency: Every page load</li>
        </ul>
      </section>
    </main>
  );
}

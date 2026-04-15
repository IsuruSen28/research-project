"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";

// Rapidly Updating Page - CSR Version
// Shows real-time or frequently updating data, client-rendered with polling
type LiveData = {
  timestamp: string;
  randomValue: number;
  stockPrice: string;
  activeUsers: number;
  ordersToday: number;
};

export default function RapidlyUpdatingCSRPage() {
  const [data, setData] = useState<LiveData | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<string>("");

  const fetchData = async () => {
    try {
      const response = await fetch("/api/live-data", {
        cache: "no-store",
      });
      if (response.ok) {
        const newData = await response.json();
        setData(newData);
        setLastUpdate(new Date().toISOString());
      }
    } catch (error) {
      console.error("Error fetching live data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Poll every 3 seconds
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  if (loading || !data) {
    return (
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-64 bg-slate-200 rounded"></div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-slate-200 rounded"></div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-amber-700">
          CSR - Rapidly Updating Page
        </p>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-3xl font-bold text-slate-900">
            Live Data Dashboard
          </h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={fetchData}>
              Refresh Now
            </Button>
            <Button variant="outline" asChild>
              <Link href="/rendering-examples">Back to Examples</Link>
            </Button>
          </div>
        </div>
        <p className="max-w-3xl text-base text-slate-700">
          This page displays rapidly updating data. Data is fetched on the
          client side and automatically refreshes every 3 seconds.
        </p>
      </header>

      {/* Live Metrics */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-6">
          <p className="text-sm text-amber-600">Random Value</p>
          <p className="mt-2 text-3xl font-bold text-amber-700">
            {data.randomValue}
          </p>
          <p className="mt-1 text-xs text-amber-500">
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
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Refresh Info */}
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm text-amber-800">
          <strong>Note:</strong> This page uses Client-Side Rendering with
          automatic polling every 3 seconds. Data updates happen in the browser
          without full page reloads.
        </p>
        <p className="mt-2 text-xs text-amber-700">
          Last client update: {lastUpdate ? new Date(lastUpdate).toLocaleTimeString() : "Never"}
        </p>
      </div>

      <section className="rounded-lg border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Client-Side Rendering (CSR)</li>
          <li>Last Update: {lastUpdate || "Loading..."}</li>
          <li>Data Timestamp: {data.timestamp}</li>
          <li>Update Method: Polling (every 3 seconds)</li>
          <li>Auto-refresh: Enabled</li>
        </ul>
      </section>
    </main>
  );
}

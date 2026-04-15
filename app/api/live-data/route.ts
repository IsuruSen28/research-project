import { NextResponse } from "next/server";

// Note: With cacheComponents enabled, dynamic export is not compatible
// Note: revalidate export is not compatible with cacheComponents

export async function GET() {
  // Simulate fetching rapidly changing data
  const timestamp = new Date().toISOString();
  const randomValue = Math.floor(Math.random() * 1000);
  const stockPrice = (Math.random() * 100 + 50).toFixed(2);
  const activeUsers = Math.floor(Math.random() * 10000) + 5000;
  const ordersToday = Math.floor(Math.random() * 500) + 100;

  return NextResponse.json({
    timestamp,
    randomValue,
    stockPrice,
    activeUsers,
    ordersToday,
  });
}

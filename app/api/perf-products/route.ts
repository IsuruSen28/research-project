import { NextResponse } from "next/server";
import { getPerfProducts } from "@/lib/perf-data";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const delayParam = url.searchParams.get("delay");
  const delay = delayParam ? Number(delayParam) : 0;

  const products = await getPerfProducts(Number.isFinite(delay) ? delay : 0);

  return NextResponse.json({
    products,
    generatedAt: new Date().toISOString(),
  });
}


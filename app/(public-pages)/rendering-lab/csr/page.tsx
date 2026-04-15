"use client";

import { useEffect, useMemo, useState } from "react";
import { PerfGrid, PerfGridSkeleton } from "@/components/perf/PerfGrid";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { PerfProduct } from "@/lib/perf-data";

type State =
  | { status: "idle"; products: PerfProduct[] }
  | { status: "loading"; products: PerfProduct[] }
  | { status: "error"; products: PerfProduct[]; message: string }
  | { status: "success"; products: PerfProduct[]; generatedAt: string };

const fetchProducts = async (delay = 320): Promise<State> => {
  try {
    const response = await fetch(`/api/perf-products?delay=${delay}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const payload = await response.json();

    return {
      status: "success",
      products: payload.products,
      generatedAt: payload.generatedAt,
    };
  } catch (error) {
    return {
      status: "error",
      products: [],
      message: error instanceof Error ? error.message : "Unknown error",
    };
  }
};

export default function CsrPage() {
  const [state, setState] = useState<State>({ status: "idle", products: [] });

  const load = async () => {
    setState((current) => ({ status: "loading", products: current.products }));
    const result = await fetchProducts();
    setState(result);
  };

  useEffect(() => {
    void load();
  }, []);

  const subtitle = useMemo(() => {
    if (state.status === "success") {
      return `Client fetched at ${new Date(state.generatedAt).toLocaleTimeString()}`;
    }
    if (state.status === "error") {
      return `Client fetch failed: ${state.message}`;
    }
    return "Waiting for client fetch...";
  }, [state]);

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-amber-700">
          CSR benchmark
        </p>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-3xl font-bold text-slate-900">
            Client-side rendering
          </h1>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href="/rendering-lab">Back to lab</Link>
            </Button>
            <Button onClick={load} variant="default">
              Refetch data
            </Button>
          </div>
        </div>
        <p className="max-w-3xl text-base text-slate-700">
          The page ships a static shell and loads data client-side. Use this to
          measure hydration time, TTI, TBT, and how the network waterfall looks
          compared to SSR and PPR. The API adds a 320ms delay by default.
        </p>
      </header>

      {state.status === "success" ? (
        <PerfGrid products={state.products} subtitle={subtitle} />
      ) : state.status === "error" ? (
        <div className="space-y-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-900">
          <p className="font-semibold">Request failed</p>
          <p>{state.message}</p>
        </div>
      ) : (
        <PerfGridSkeleton count={8} />
      )}

      <section className="rounded-lg border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <p className="font-semibold">What to look at</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Hydration time before content becomes interactive</li>
          <li>JS bundle size and TBT under throttling</li>
          <li>Layout stability during client data loading (CLS)</li>
        </ul>
      </section>
    </main>
  );
}


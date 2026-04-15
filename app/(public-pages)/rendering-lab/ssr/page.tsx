import { PerfGrid } from "@/components/perf/PerfGrid";
import { Button } from "@/components/ui/button";
import { getPerfProducts } from "@/lib/perf-data";
import Link from "next/link";

// Note: With cacheComponents enabled, dynamic export is not compatible

export default async function SsrPage() {
  const products = await getPerfProducts(260);

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-blue-700">
          SSR benchmark
        </p>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-3xl font-bold text-slate-900">
            Server-side rendering
          </h1>
          <Button variant="outline" asChild>
            <Link href="/rendering-lab">Back to lab</Link>
          </Button>
        </div>
        <p className="max-w-3xl text-base text-slate-700">
          This route renders on the server for every request (no cache). Measure
          TTFB/server render time alongside the initial paint and streaming
          behavior. Data fetching has an artificial 260ms delay to keep timings
          visible.
        </p>
      </header>

      <PerfGrid
        products={products}
        subtitle="Rendered on the server, streamed to the client."
      />

      <section className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        <p className="font-semibold">What to look at</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Server render time vs. TTFB</li>
          <li>FCP/LCP with a streaming response</li>
          <li>Hydration cost once React attaches listeners</li>
        </ul>
      </section>
    </main>
  );
}


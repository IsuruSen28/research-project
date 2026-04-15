import { Suspense } from "react";
import { PerfGrid, PerfGridSkeleton } from "@/components/perf/PerfGrid";
import { Button } from "@/components/ui/button";
import { getPerfProducts, getStaticHeroProducts } from "@/lib/perf-data";
import Link from "next/link";

// Note: With cacheComponents enabled, PPR is available globally
// Note: revalidate export is not compatible with cacheComponents

const DynamicSegment = async () => {
  const products = await getPerfProducts(380);

  return (
    <PerfGrid
      products={products}
      subtitle="Dynamic segment streamed after the static shell."
    />
  );
};

export default function PprPage() {
  const staticProducts = getStaticHeroProducts(6);

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-700">
          PPR benchmark
        </p>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-3xl font-bold text-slate-900">
            Partial prerendering
          </h1>
          <Button variant="outline" asChild>
            <Link href="/rendering-lab">Back to lab</Link>
          </Button>
        </div>
        <p className="max-w-3xl text-base text-slate-700">
          The static shell (hero grid) is prerendered at build time. The larger
          grid is streamed later inside a Suspense boundary, illustrating how
          Partial Pre-rendering keeps FCP/LCP low while still supporting dynamic
          data.
        </p>
      </header>

      <section className="space-y-4 rounded-lg border border-emerald-100 bg-emerald-50/70 p-4">
        <h2 className="text-lg font-semibold text-emerald-900">
          Static shell (prerendered)
        </h2>
        <PerfGrid
          products={staticProducts}
          subtitle="This section is produced at build time to anchor FCP/LCP."
        />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Streamed dynamic segment
          </h2>
          <p className="text-sm text-slate-600">Delay: 380ms</p>
        </div>
        <Suspense fallback={<PerfGridSkeleton count={8} />}>
          <DynamicSegment />
        </Suspense>
      </section>

      <section className="rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
        <p className="font-semibold">What to look at</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Shell FCP/LCP versus streamed content timing</li>
          <li>Hydration overlap between static and streamed sections</li>
          <li>Compare bundle size and TBT to CSR</li>
        </ul>
      </section>
    </main>
  );
}


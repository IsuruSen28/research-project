import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Pure Static Content Page - PPR Version
// Static shell is prerendered, dynamic sections can be streamed
// Note: With cacheComponents enabled, PPR is available globally
// Note: revalidate export is not compatible with cacheComponents

// Static shell content (prerendered at build time)
const StaticShell = () => {
  return (
    <section className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-2xl font-semibold text-slate-900">
          Our Mission
        </h2>
        <p className="text-slate-700 leading-relaxed">
          We are committed to providing exceptional products and services that
          enhance the lives of our customers. Our mission is to deliver
          quality, innovation, and value in everything we do.
        </p>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-2xl font-semibold text-slate-900">
          Our Values
        </h2>
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start">
            <span className="mr-2 text-emerald-600">•</span>
            <span>
              <strong>Integrity:</strong> We conduct business with honesty
              and transparency.
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 text-emerald-600">•</span>
            <span>
              <strong>Innovation:</strong> We continuously seek new ways to
              improve and evolve.
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 text-emerald-600">•</span>
            <span>
              <strong>Customer Focus:</strong> Our customers are at the heart
              of everything we do.
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 text-emerald-600">•</span>
            <span>
              <strong>Sustainability:</strong> We are committed to
              environmental responsibility.
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
};

// Dynamic segment (could be streamed if needed)
const DynamicSegment = async () => {
  // Simulate a small delay for demonstration
  await new Promise((resolve) => setTimeout(resolve, 100));
  const renderTime = new Date().toISOString();

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-2xl font-semibold text-slate-900">
        Our History
      </h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Founded in 2010, we started as a small team with a big vision. Over
        the years, we have grown into a trusted brand serving thousands of
        customers worldwide. Our journey has been marked by continuous
        growth, innovation, and a steadfast commitment to excellence.
      </p>
      <div className="mt-4 text-sm text-slate-500">
        Last updated: {renderTime}
      </div>
    </div>
  );
};

export default function StaticContentPPRPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-700">
          PPR - Pure Static Content
        </p>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-3xl font-bold text-slate-900">
            About Our Company
          </h1>
          <Button variant="outline" asChild>
            <Link href="/rendering-examples">Back to Examples</Link>
          </Button>
        </div>
        <p className="max-w-3xl text-base text-slate-700">
          This page uses Partial Prerendering. The static shell is prerendered
          at build time, while dynamic sections can be streamed when needed.
        </p>
      </header>

      <StaticShell />

      <Suspense
        fallback={
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="animate-pulse space-y-4">
              <div className="h-6 w-48 bg-slate-200 rounded"></div>
              <div className="h-4 w-full bg-slate-200 rounded"></div>
              <div className="h-4 w-3/4 bg-slate-200 rounded"></div>
            </div>
          </div>
        }
      >
        <DynamicSegment />
      </Suspense>

      <section className="rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Partial Prerendering (PPR)</li>
          <li>Static Shell: Prerendered at build time</li>
          <li>Dynamic Segment: Streamed after initial render</li>
          <li>Revalidation: 3600 seconds</li>
        </ul>
      </section>
    </main>
  );
}

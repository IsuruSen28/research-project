import { Button } from "@/components/ui/button";
import Link from "next/link";

// Pure Static Content Page - SSR Version
// This page renders completely static content on the server
// Note: With cacheComponents enabled, dynamic export is not compatible

export default async function StaticContentSSRPage() {
  // Simulate some server-side processing
  const renderTime = new Date().toISOString();

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-blue-700">
          SSR - Pure Static Content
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
          This is a pure static content page rendered on the server. The content
          is generated at request time but contains no dynamic data.
        </p>
      </header>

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
              <span className="mr-2 text-blue-600">•</span>
              <span>
                <strong>Integrity:</strong> We conduct business with honesty
                and transparency.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-blue-600">•</span>
              <span>
                <strong>Innovation:</strong> We continuously seek new ways to
                improve and evolve.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-blue-600">•</span>
              <span>
                <strong>Customer Focus:</strong> Our customers are at the heart
                of everything we do.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-blue-600">•</span>
              <span>
                <strong>Sustainability:</strong> We are committed to
                environmental responsibility.
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900">
            Our History
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Founded in 2010, we started as a small team with a big vision. Over
            the years, we have grown into a trusted brand serving thousands of
            customers worldwide. Our journey has been marked by continuous
            growth, innovation, and a steadfast commitment to excellence.
          </p>
        </div>
      </section>

      <section className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Server-Side Rendering (SSR)</li>
          <li>Rendered at: {renderTime}</li>
          <li>Content Type: Pure Static (no dynamic data)</li>
          <li>Cache: Disabled (force-dynamic)</li>
        </ul>
      </section>
    </main>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";

// Pure Static Content Page - CSR Version
// This page renders static content on the client side
export default function StaticContentCSRPage() {
  const [mounted, setMounted] = useState(false);
  const [renderTime, setRenderTime] = useState<string>("");

  useEffect(() => {
    setMounted(true);
    setRenderTime(new Date().toISOString());
  }, []);

  if (!mounted) {
    return (
      <main className="mx-auto max-w-4xl space-y-8 px-4 py-10">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-64 bg-slate-200 rounded"></div>
          <div className="h-4 w-full bg-slate-200 rounded"></div>
          <div className="h-4 w-3/4 bg-slate-200 rounded"></div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-amber-700">
          CSR - Pure Static Content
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
          This is a pure static content page rendered on the client. The
          content is loaded and rendered in the browser after hydration.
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
              <span className="mr-2 text-amber-600">•</span>
              <span>
                <strong>Integrity:</strong> We conduct business with honesty
                and transparency.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-amber-600">•</span>
              <span>
                <strong>Innovation:</strong> We continuously seek new ways to
                improve and evolve.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-amber-600">•</span>
              <span>
                <strong>Customer Focus:</strong> Our customers are at the heart
                of everything we do.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-amber-600">•</span>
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

      <section className="rounded-lg border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Client-Side Rendering (CSR)</li>
          <li>Rendered at: {renderTime || "Loading..."}</li>
          <li>Content Type: Pure Static (no dynamic data)</li>
          <li>Hydration: Required before content display</li>
        </ul>
      </section>
    </main>
  );
}

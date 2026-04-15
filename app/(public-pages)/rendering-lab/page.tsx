import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const scenarios = [
  {
    href: "/rendering-lab/ssr",
    title: "Server-side rendering (SSR)",
    desc: "Data is rendered on the server on every request. Good for measuring TTFB, FCP, and render cost under load.",
  },
  {
    href: "/rendering-lab/csr",
    title: "Client-side rendering (CSR)",
    desc: "Page shell is static, data loads on the client via fetch. Use this to observe hydration, TTI, and TBT changes.",
  },
  {
    href: "/rendering-lab/ppr",
    title: "Partial prerendering (PPR)",
    desc: "Static shell with a streamed dynamic segment. Lets you compare how PPR affects FCP/LCP versus SSR and CSR.",
  },
];

export default function RenderingLabPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-700">
          Rendering lab
        </p>
        <h1 className="text-3xl font-bold text-slate-900">
          Compare SSR, CSR, and Partial Pre-rendering
        </h1>
        <p className="max-w-3xl text-base text-slate-700">
          Each page renders the same product grid but uses a different rendering
          mode. Run Lighthouse or WebPageTest against these routes to capture
          FCP, LCP, CLS, hydration time, TTI, TBT, bundle size, server render
          time, and static generation time.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {scenarios.map((scenario) => (
          <Card key={scenario.href} className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">{scenario.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between space-y-4 text-slate-700">
              <p>{scenario.desc}</p>
              <div>
                <Button asChild className="w-full">
                  <Link href={scenario.href}>Open page</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-lg border border-dashed border-emerald-200 bg-emerald-50 px-6 py-4 text-sm text-emerald-800">
        <p className="font-semibold">Measurement tips</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Warm and cold runs: include a cache miss to see server render time.</li>
          <li>Throttle CPU/network to surface hydration and TBT impacts.</li>
          <li>Capture JS bundle sizes from devtools coverage or Lighthouse.</li>
          <li>Use the same viewport/device to compare LCP and CLS across modes.</li>
        </ul>
      </section>
    </main>
  );
}


import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Main index page for rendering examples
export default function RenderingExamplesPage() {
  const examples = [
    {
      title: "Pure Static Content Page",
      description: "A page with completely static content, no dynamic data",
      routes: {
        ssr: "/rendering-examples/static-content/ssr",
        csr: "/rendering-examples/static-content/csr",
        ppr: "/rendering-examples/static-content/ppr",
      },
    },
    {
      title: "Landing Page",
      description: "A marketing landing page with featured products and stats",
      routes: {
        ssr: "/rendering-examples/landing/ssr",
        csr: "/rendering-examples/landing/csr",
        ppr: "/rendering-examples/landing/ppr",
      },
    },
    {
      title: "Content Listing Page (Semi-Dynamic)",
      description: "A product listing page with pagination and filtering",
      routes: {
        ssr: "/rendering-examples/content-listing/ssr",
        csr: "/rendering-examples/content-listing/csr",
        ppr: "/rendering-examples/content-listing/ppr",
      },
    },
    // {
    //   title: "E-commerce Product Detail Page",
    //   description: "A detailed product page with images, variants, and pricing",
    //   routes: {
    //     ssr: null, // Dynamic route - requires productId
    //     csr: null, // Dynamic route - requires productId
    //     ppr: null, // Dynamic route - requires productId
    //   },
    //   note: "Dynamic route - visit /rendering-examples/product-detail/{ssr|csr|ppr}/[productId] with a real product ID",
    //   isDynamic: true,
    // },
    {
      title: "Authenticated Dashboard Page",
      description: "A user dashboard requiring authentication with personal data",
      routes: {
        ssr: "/rendering-examples/dashboard/ssr",
        csr: "/rendering-examples/dashboard/csr",
        ppr: "/rendering-examples/dashboard/ppr",
      },
      note: "Requires authentication - redirects to login if not authenticated",
    },
    {
      title: "Hybrid Cart / Checkout Page",
      description: "Combines shopping cart display with checkout form",
      routes: {
        ssr: "/rendering-examples/cart-checkout/ssr",
        csr: "/rendering-examples/cart-checkout/csr",
        ppr: "/rendering-examples/cart-checkout/ppr",
      },
    },
    {
      title: "Rapidly Updating Page",
      description: "A page displaying frequently changing real-time data",
      routes: {
        ssr: "/rendering-examples/rapidly-updating/ssr",
        csr: "/rendering-examples/rapidly-updating/csr",
        ppr: "/rendering-examples/rapidly-updating/ppr",
      },
    },
  ];

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-10">
      <header className="space-y-4 text-center">
        <h1 className="text-4xl font-bold text-slate-900">
          Rendering Examples
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-slate-700">
          Explore different page types implemented with three rendering methods:
          Server-Side Rendering (SSR), Client-Side Rendering (CSR), and Partial
          Prerendering (PPR).
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {examples.map((example, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl">{example.title}</CardTitle>
              <CardDescription>{example.description}</CardDescription>
              {example.note && (
                <p className="mt-2 text-xs text-amber-600">{example.note}</p>
              )}
            </CardHeader>
            <CardContent className="flex-1 space-y-3">
              {example.isDynamic ? (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                  <p className="font-semibold mb-1">Dynamic Route</p>
                  <p className="text-xs">
                    Use: <code className="bg-amber-100 px-1 rounded">/rendering-examples/product-detail/&#123;ssr|csr|ppr&#125;/[productId]</code>
                  </p>
                  <p className="text-xs mt-2">
                    Replace <code className="bg-amber-100 px-1 rounded">[productId]</code> with an actual product ID from your database.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div>
                    <p className="text-xs font-semibold text-blue-700 mb-1">
                      SSR
                    </p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href={example.routes.ssr!}>View SSR Version</Link>
                    </Button>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-amber-700 mb-1">
                      CSR
                    </p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href={example.routes.csr!}>View CSR Version</Link>
                    </Button>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-emerald-700 mb-1">
                      PPR
                    </p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href={example.routes.ppr!}>View PPR Version</Link>
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="rounded-lg border border-slate-200 bg-slate-50 p-6">
        <h2 className="mb-4 text-2xl font-bold text-slate-900">
          Rendering Methods Explained
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div>
            <h3 className="mb-2 font-semibold text-blue-700">SSR</h3>
            <p className="text-sm text-slate-700">
              Server-Side Rendering: Pages are rendered on the server for each
              request. Best for SEO, initial load performance, and dynamic
              content.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-semibold text-amber-700">CSR</h3>
            <p className="text-sm text-slate-700">
              Client-Side Rendering: Pages are rendered in the browser after
              JavaScript loads. Best for highly interactive apps and user-specific
              content.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-semibold text-emerald-700">PPR</h3>
            <p className="text-sm text-slate-700">
              Partial Prerendering: Combines static shell with dynamic streaming.
              Best for pages that need fast initial load with some dynamic
              content.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

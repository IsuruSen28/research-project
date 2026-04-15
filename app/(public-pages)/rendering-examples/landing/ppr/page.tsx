import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { prisma } from "@/lib/providers/prisma";

// Landing Page - PPR Version
// Static shell prerendered, dynamic content streamed
// Note: With cacheComponents enabled, PPR is available globally
// Note: revalidate export is not compatible with cacheComponents

// Static shell (prerendered)
const StaticShell = () => {
  return (
    <>
      <header className="space-y-4 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-700">
          PPR - Landing Page
        </p>
        <div className="flex items-center justify-center gap-3">
          <h1 className="text-5xl font-bold text-slate-900">
            Welcome to Our Store
          </h1>
          <Button variant="outline" asChild>
            <Link href="/rendering-examples">Back to Examples</Link>
          </Button>
        </div>
        <p className="mx-auto max-w-2xl text-lg text-slate-700">
          Discover amazing products and exceptional quality. The static shell
          loads instantly, with dynamic content streaming in.
        </p>
      </header>

      {/* CTA Section - Static */}
      <section className="rounded-lg border border-emerald-200 bg-gradient-to-r from-emerald-50 to-emerald-100 p-8 text-center">
        <h2 className="mb-4 text-3xl font-bold text-slate-900">
          Ready to Get Started?
        </h2>
        <p className="mb-6 text-slate-700">
          Explore our full catalog and find exactly what you're looking for.
        </p>
        <Button size="lg" asChild>
          <Link href="/collections">Browse All Products</Link>
        </Button>
      </section>
    </>
  );
};

// Dynamic stats section
const DynamicStats = async () => {
  await new Promise((resolve) => setTimeout(resolve, 150));
  
  try {
    const [totalProducts, totalCategories, totalBrands] = await Promise.all([
      prisma.product.count(),
      prisma.category.count(),
      prisma.brand.count(),
    ]);
    
    return (
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center">
          <div className="text-4xl font-bold text-emerald-700">
            {totalProducts}
          </div>
          <div className="mt-2 text-sm text-emerald-600">Products</div>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center">
          <div className="text-4xl font-bold text-emerald-700">
            {totalCategories}
          </div>
          <div className="mt-2 text-sm text-emerald-600">Categories</div>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center">
          <div className="text-4xl font-bold text-emerald-700">
            {totalBrands}
          </div>
          <div className="mt-2 text-sm text-emerald-600">Brands</div>
        </div>
      </section>
    );
  } catch (error) {
    return (
      <section className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-700">
        Error loading statistics
      </section>
    );
  }
};

// Dynamic products section
const DynamicProducts = async () => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  
  try {
    const products = await prisma.product.findMany({
      take: 6,
      include: {
        images: true,
        brand: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return (
      <section className="space-y-4">
        <h2 className="text-3xl font-bold text-slate-900">Featured Products</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 aspect-square w-full overflow-hidden rounded-lg bg-slate-100">
                {product.images[0] ? (
                  <img
                    src={product.images[0].publicUrl}
                    alt={product.images[0].altText || product.productName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400">
                    No Image
                  </div>
                )}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">
                {product.productName}
              </h3>
              <p className="mb-2 text-sm text-slate-600 line-clamp-2">
                {product.description || "No description available"}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-emerald-600">
                  ${parseFloat(product.price.toString()).toFixed(2)}
                </span>
                {product.brand && (
                  <span className="text-sm text-slate-500">
                    {product.brand.name}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  } catch (error) {
    return (
      <section className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-700">
        Error loading products
      </section>
    );
  }
};

export default function LandingPPRPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-12 px-4 py-10">
      <StaticShell />

      <Suspense
        fallback={
          <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="animate-pulse rounded-lg border border-slate-200 bg-slate-100 p-6"
              >
                <div className="h-12 w-24 bg-slate-200 rounded mx-auto"></div>
                <div className="mt-2 h-4 w-16 bg-slate-200 rounded mx-auto"></div>
              </div>
            ))}
          </section>
        }
      >
        <DynamicStats />
      </Suspense>

      <Suspense
        fallback={
          <section className="space-y-4">
            <div className="h-8 w-48 bg-slate-200 rounded animate-pulse"></div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="animate-pulse rounded-lg border border-slate-200 bg-slate-100 p-6"
                >
                  <div className="mb-4 aspect-square w-full bg-slate-200 rounded"></div>
                  <div className="h-6 w-3/4 bg-slate-200 rounded mb-2"></div>
                  <div className="h-4 w-full bg-slate-200 rounded mb-2"></div>
                  <div className="h-6 w-1/2 bg-slate-200 rounded"></div>
                </div>
              ))}
            </div>
          </section>
        }
      >
        <DynamicProducts />
      </Suspense>

      <section className="rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Partial Prerendering (PPR)</li>
          <li>Static Shell: Prerendered at build time</li>
          <li>Dynamic Sections: Stats and products streamed after initial render</li>
          <li>Revalidation: 300 seconds</li>
        </ul>
      </section>
    </main>
  );
}

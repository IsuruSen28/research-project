import { Button } from "@/components/ui/button";
import Link from "next/link";
import { prisma } from "@/lib/providers/prisma";

// Landing Page - SSR Version
// Fetches featured products and stats on the server
// Note: With cacheComponents enabled, dynamic export is not compatible

async function getFeaturedProducts() {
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
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

async function getStats() {
  try {
    const [totalProducts, totalCategories, totalBrands] = await Promise.all([
      prisma.product.count(),
      prisma.category.count(),
      prisma.brand.count(),
    ]);
    return { totalProducts, totalCategories, totalBrands };
  } catch (error) {
    console.error("Error fetching stats:", error);
    return { totalProducts: 0, totalCategories: 0, totalBrands: 0 };
  }
}

export default async function LandingSSRPage() {
  const [products, stats] = await Promise.all([
    getFeaturedProducts(),
    getStats(),
  ]);
  const renderTime = new Date().toISOString();

  return (
    <main className="mx-auto max-w-7xl space-y-12 px-4 py-10">
      <header className="space-y-4 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-blue-700">
          SSR - Landing Page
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
          Discover amazing products and exceptional quality. Everything is
          rendered on the server for optimal performance.
        </p>
      </header>

      {/* Stats Section */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-6 text-center">
          <div className="text-4xl font-bold text-blue-700">
            {stats.totalProducts}
          </div>
          <div className="mt-2 text-sm text-blue-600">Products</div>
        </div>
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-6 text-center">
          <div className="text-4xl font-bold text-blue-700">
            {stats.totalCategories}
          </div>
          <div className="mt-2 text-sm text-blue-600">Categories</div>
        </div>
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-6 text-center">
          <div className="text-4xl font-bold text-blue-700">
            {stats.totalBrands}
          </div>
          <div className="mt-2 text-sm text-blue-600">Brands</div>
        </div>
      </section>

      {/* Featured Products */}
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
                <span className="text-xl font-bold text-blue-600">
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

      {/* CTA Section */}
      <section className="rounded-lg border border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100 p-8 text-center">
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

      <section className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Server-Side Rendering (SSR)</li>
          <li>Rendered at: {renderTime}</li>
          <li>Data Fetched: Products and stats from database</li>
          <li>Cache: Disabled (force-dynamic)</li>
        </ul>
      </section>
    </main>
  );
}

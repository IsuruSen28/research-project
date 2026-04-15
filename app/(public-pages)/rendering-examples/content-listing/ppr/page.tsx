import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { prisma } from "@/lib/providers/prisma";

// Content Listing Page (Semi-Dynamic) - PPR Version
// Static shell prerendered, product list streamed
// Note: With cacheComponents enabled, PPR is available globally
// Note: revalidate export is not compatible with cacheComponents

// Static shell
const StaticShell = () => {
  return (
    <header className="space-y-2">
      <p className="text-xs uppercase tracking-[0.25em] text-emerald-700">
        PPR - Content Listing (Semi-Dynamic)
      </p>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h1 className="text-3xl font-bold text-slate-900">All Products</h1>
        <Button variant="outline" asChild>
          <Link href="/rendering-examples">Back to Examples</Link>
        </Button>
      </div>
      <p className="max-w-3xl text-base text-slate-700">
        Browse our complete product catalog. The page shell loads instantly,
        with products streaming in dynamically.
      </p>
    </header>
  );
};

// Dynamic products list
const DynamicProducts = async ({
  page,
}: {
  page: number;
}) => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  
  const limit = 12;
  const skip = (page - 1) * limit;

  try {
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        skip,
        take: limit,
        include: {
          images: true,
          brand: true,
          category: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      }),
      prisma.product.count(),
    ]);

    const totalPages = Math.ceil(total / limit);
    const renderTime = new Date().toISOString();

    return (
      <>
        {/* Results Summary */}
        <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
          <p className="text-sm text-slate-700">
            Showing {products.length} of {total} products (Page {page} of{" "}
            {totalPages})
          </p>
          <p className="text-xs text-slate-500">
            Streamed at: {new Date(renderTime).toLocaleTimeString()}
          </p>
        </div>

        {/* Product Grid */}
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-lg"
            >
              <div className="mb-4 aspect-square w-full overflow-hidden rounded-lg bg-slate-100">
                {product.images[0] ? (
                  <img
                    src={product.images[0].publicUrl}
                    alt={product.images[0].altText || product.productName}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400">
                    No Image
                  </div>
                )}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900 line-clamp-1">
                {product.productName}
              </h3>
              {product.category && (
                <p className="mb-2 text-xs text-slate-500">
                  {product.category.name}
                </p>
              )}
              <p className="mb-3 text-sm text-slate-600 line-clamp-2">
                {product.description || "No description available"}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-emerald-600">
                  ${parseFloat(product.price.toString()).toFixed(2)}
                </span>
                {product.brand && (
                  <span className="text-xs text-slate-500">
                    {product.brand.name}
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    product.stock > 0
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>
            </div>
          ))}
        </section>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            {page > 1 && (
              <Button variant="outline" asChild>
                <Link href={`?page=${page - 1}`}>Previous</Link>
              </Button>
            )}
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }
                return (
                  <Button
                    key={pageNum}
                    variant={page === pageNum ? "default" : "outline"}
                    asChild
                  >
                    <Link href={`?page=${pageNum}`}>{pageNum}</Link>
                  </Button>
                );
              })}
            </div>
            {page < totalPages && (
              <Button variant="outline" asChild>
                <Link href={`?page=${page + 1}`}>Next</Link>
              </Button>
            )}
          </div>
        )}
      </>
    );
  } catch (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-700">
        Error loading products
      </div>
    );
  }
};

export default async function ContentListingPPRPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = parseInt(params.page || "1", 10);

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-10">
      <StaticShell />

      <Suspense
        fallback={
          <>
            <div className="animate-pulse rounded-lg border border-slate-200 bg-slate-100 px-4 py-3">
              <div className="h-6 w-64 bg-slate-200 rounded"></div>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div
                  key={i}
                  className="animate-pulse rounded-lg border border-slate-200 bg-slate-100 p-4"
                >
                  <div className="mb-4 aspect-square w-full bg-slate-200 rounded"></div>
                  <div className="h-6 w-3/4 bg-slate-200 rounded mb-2"></div>
                  <div className="h-4 w-full bg-slate-200 rounded mb-2"></div>
                  <div className="h-6 w-1/2 bg-slate-200 rounded"></div>
                </div>
              ))}
            </div>
          </>
        }
      >
        <DynamicProducts page={page} />
      </Suspense>

      <section className="rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Partial Prerendering (PPR)</li>
          <li>Static Shell: Prerendered at build time</li>
          <li>Product List: Streamed dynamically</li>
          <li>Revalidation: 60 seconds</li>
        </ul>
      </section>
    </main>
  );
}

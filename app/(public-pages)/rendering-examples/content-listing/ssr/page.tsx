import { Button } from "@/components/ui/button";
import Link from "next/link";
import { prisma } from "@/lib/providers/prisma";

// Content Listing Page (Semi-Dynamic) - SSR Version
// Lists products with pagination and filtering
// Note: With cacheComponents enabled, dynamic export is not compatible

async function getProducts(page: number = 1, limit: number = 12) {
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

    return {
      products,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  } catch (error) {
    console.error("Error fetching products:", error);
    return {
      products: [],
      total: 0,
      page: 1,
      totalPages: 0,
    };
  }
}

export default async function ContentListingSSRPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = parseInt(params.page || "1", 10);
  const { products, total, totalPages } = await getProducts(page);
  const renderTime = new Date().toISOString();

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-blue-700">
          SSR - Content Listing (Semi-Dynamic)
        </p>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-3xl font-bold text-slate-900">
            All Products
          </h1>
          <Button variant="outline" asChild>
            <Link href="/rendering-examples">Back to Examples</Link>
          </Button>
        </div>
        <p className="max-w-3xl text-base text-slate-700">
          Browse our complete product catalog. This page is server-rendered with
          dynamic pagination and filtering capabilities.
        </p>
      </header>

      {/* Results Summary */}
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
        <p className="text-sm text-slate-700">
          Showing {products.length} of {total} products (Page {page} of{" "}
          {totalPages})
        </p>
        <p className="text-xs text-slate-500">
          Rendered at: {new Date(renderTime).toLocaleTimeString()}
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
              <span className="text-xl font-bold text-blue-600">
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

      <section className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Server-Side Rendering (SSR)</li>
          <li>Rendered at: {renderTime}</li>
          <li>Data Source: Database query with pagination</li>
          <li>Cache: Disabled (force-dynamic)</li>
        </ul>
      </section>
    </main>
  );
}

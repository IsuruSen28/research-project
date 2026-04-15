"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

// Content Listing Page (Semi-Dynamic) - CSR Version
// Lists products with client-side pagination
type Product = {
  id: string;
  productName: string;
  description: string | null;
  price: number;
  stock: number;
  images: { publicUrl: string; altText: string | null }[];
  brand: { name: string } | null;
  category: { name: string } | null;
};

type ProductsResponse = {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
};

export default function ContentListingCSRPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [data, setData] = useState<ProductsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [renderTime, setRenderTime] = useState<string>("");

  const page = parseInt(searchParams.get("page") || "1", 10);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/products?page=${page}&limit=12`, {
          cache: "no-store",
        });
        if (response.ok) {
          const products = await response.json();
          // Simulate pagination on client side
          const limit = 12;
          const start = (page - 1) * limit;
          const end = start + limit;
          const paginatedProducts = products.slice(start, end);
          const total = products.length;
          const totalPages = Math.ceil(total / limit);

          setData({
            products: paginatedProducts,
            total,
            page,
            totalPages,
          });
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
        setRenderTime(new Date().toISOString());
      }
    };

    fetchProducts();
  }, [page]);

  if (loading || !data) {
    return (
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-10">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-64 bg-slate-200 rounded"></div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="h-80 bg-slate-200 rounded"></div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-amber-700">
          CSR - Content Listing (Semi-Dynamic)
        </p>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-3xl font-bold text-slate-900">All Products</h1>
          <Button variant="outline" asChild>
            <Link href="/rendering-examples">Back to Examples</Link>
          </Button>
        </div>
        <p className="max-w-3xl text-base text-slate-700">
          Browse our complete product catalog. This page loads data on the
          client side with pagination handled in the browser.
        </p>
      </header>

      {/* Results Summary */}
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
        <p className="text-sm text-slate-700">
          Showing {data.products.length} of {data.total} products (Page{" "}
          {data.page} of {data.totalPages})
        </p>
        <p className="text-xs text-slate-500">
          Rendered at: {new Date(renderTime).toLocaleTimeString()}
        </p>
      </div>

      {/* Product Grid */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.products.map((product) => (
          <div
            key={product.id}
            className="group rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-lg"
          >
            <div className="mb-4 aspect-square w-full overflow-hidden rounded-lg bg-slate-100">
              {product.images?.[0] ? (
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
              <span className="text-xl font-bold text-amber-600">
                ${product.price.toFixed(2)}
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
      {data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {data.page > 1 && (
            <Button
              variant="outline"
              onClick={() => router.push(`?page=${data.page - 1}`)}
            >
              Previous
            </Button>
          )}
          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(5, data.totalPages) }, (_, i) => {
              let pageNum;
              if (data.totalPages <= 5) {
                pageNum = i + 1;
              } else if (data.page <= 3) {
                pageNum = i + 1;
              } else if (data.page >= data.totalPages - 2) {
                pageNum = data.totalPages - 4 + i;
              } else {
                pageNum = data.page - 2 + i;
              }
              return (
                <Button
                  key={pageNum}
                  variant={data.page === pageNum ? "default" : "outline"}
                  onClick={() => router.push(`?page=${pageNum}`)}
                >
                  {pageNum}
                </Button>
              );
            })}
          </div>
          {data.page < data.totalPages && (
            <Button
              variant="outline"
              onClick={() => router.push(`?page=${data.page + 1}`)}
            >
              Next
            </Button>
          )}
        </div>
      )}

      <section className="rounded-lg border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Client-Side Rendering (CSR)</li>
          <li>Rendered at: {renderTime || "Loading..."}</li>
          <li>Data Source: API call after hydration</li>
          <li>Pagination: Handled on client side</li>
        </ul>
      </section>
    </main>
  );
}

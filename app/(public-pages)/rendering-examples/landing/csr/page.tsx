"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";

// Landing Page - CSR Version
// Fetches data on the client side
type Product = {
  id: string;
  productName: string;
  description: string | null;
  price: number;
  images: { publicUrl: string; altText: string | null }[];
  brand: { name: string } | null;
};

type Stats = {
  totalProducts: number;
  totalCategories: number;
  totalBrands: number;
};

export default function LandingCSRPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalProducts: 0,
    totalCategories: 0,
    totalBrands: 0,
  });
  const [loading, setLoading] = useState(true);
  const [renderTime, setRenderTime] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, statsRes] = await Promise.all([
          fetch("/api/products?limit=6"),
          fetch("/api/stats"),
        ]);

        if (productsRes.ok) {
          const productsData = await productsRes.json();
          setProducts(productsData.slice(0, 6));
        }

        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setStats(statsData);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
        setRenderTime(new Date().toISOString());
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <main className="mx-auto max-w-7xl space-y-12 px-4 py-10">
        <div className="animate-pulse space-y-8">
          <div className="h-12 w-96 bg-slate-200 rounded mx-auto"></div>
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-slate-200 rounded"></div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 bg-slate-200 rounded"></div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl space-y-12 px-4 py-10">
      <header className="space-y-4 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-amber-700">
          CSR - Landing Page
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
          loaded on the client side after hydration.
        </p>
      </header>

      {/* Stats Section */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-center">
          <div className="text-4xl font-bold text-amber-700">
            {stats.totalProducts}
          </div>
          <div className="mt-2 text-sm text-amber-600">Products</div>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-center">
          <div className="text-4xl font-bold text-amber-700">
            {stats.totalCategories}
          </div>
          <div className="mt-2 text-sm text-amber-600">Categories</div>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-center">
          <div className="text-4xl font-bold text-amber-700">
            {stats.totalBrands}
          </div>
          <div className="mt-2 text-sm text-amber-600">Brands</div>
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
                {product.images?.[0] ? (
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
                <span className="text-xl font-bold text-amber-600">
                  ${product.price.toFixed(2)}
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
      <section className="rounded-lg border border-amber-200 bg-gradient-to-r from-amber-50 to-amber-100 p-8 text-center">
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

      <section className="rounded-lg border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Client-Side Rendering (CSR)</li>
          <li>Rendered at: {renderTime || "Loading..."}</li>
          <li>Data Fetched: After hydration via API calls</li>
          <li>Hydration: Required before content display</li>
        </ul>
      </section>
    </main>
  );
}

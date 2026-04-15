import Image from "next/image";
import { PerfProduct } from "@/lib/perf-data";
import { Badge } from "@/components/ui/badge";

type PerfGridProps = {
  products: PerfProduct[];
  subtitle?: string;
};

export const PerfGrid = ({ products, subtitle }: PerfGridProps) => {
  return (
    <div className="space-y-4">
      {subtitle ? (
        <p className="text-sm text-slate-600">{subtitle}</p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, index) => (
          <article
            key={product.id}
            className="rounded-lg border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur"
          >
            <div className="relative mb-3 h-52 overflow-hidden rounded-md bg-slate-100">
              <Image
                src={product.image}
                alt={product.title}
                fill
                priority={index < 2}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                className="object-cover transition-transform duration-300 ease-out hover:scale-105"
              />
              <div className="absolute left-2 top-2 flex gap-2">
                <Badge variant="secondary" className="capitalize">
                  {product.tag}
                </Badge>
                <Badge variant="outline" className="bg-white/70">
                  {product.category}
                </Badge>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-slate-500">
                Stock: {product.stock} · Rating {product.rating.toFixed(1)}
              </p>
              <h3 className="text-lg font-semibold text-slate-900">
                {product.title}
              </h3>
              <p className="text-base font-medium text-emerald-700">
                ${product.price.toFixed(2)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const PerfGridSkeleton = ({ count = 8 }: { count?: number }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-lg border border-slate-200 bg-white/60 p-4"
        >
          <div className="mb-3 h-52 rounded-md bg-slate-200" />
          <div className="space-y-2">
            <div className="h-4 w-24 rounded bg-slate-200" />
            <div className="h-5 w-3/4 rounded bg-slate-200" />
            <div className="h-4 w-20 rounded bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
};


"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Package } from "lucide-react";
import { useProduct } from "@/hooks/use-product";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import SectionHeading from "./SectionHeading";

const DISPLAY_LIMIT = 8;

export default function HomeProducts() {
  const { products, isLoading, isError } = useProduct();

  const displayProducts = useMemo(
    () => products.slice(0, DISPLAY_LIMIT),
    [products],
  );

  const sourcingCardSpan =
    displayProducts.length === 1
      ? "sm:col-span-1 lg:col-span-3"
      : displayProducts.length === 2
        ? "sm:col-span-2 lg:col-span-2"
        : "sm:col-span-1 lg:col-span-1";

  return (
    <section className="relative w-full overflow-hidden py-16 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Parts"
          title="Popular Spare Parts"
          description="A selection of frequently ordered components, ready to keep your fleet working."
          action={
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              View All Products
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          }
        />

        <div className="mt-10 lg:mt-14">
          {/* Loading */}
          {isLoading && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-2xl border border-border/60 bg-card"
                >
                  <Skeleton className="aspect-square w-full rounded-none" />
                  <div className="space-y-2.5 p-4">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-3 w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {isError && !isLoading && (
            <div className="py-16 text-center">
              <Package className="mx-auto size-12 text-muted-foreground/40" />
              <p className="mt-3 text-lg font-medium text-destructive">
                Failed to load products
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Please try again later
              </p>
            </div>
          )}

          {/* Empty */}
          {!isLoading && !isError && products.length === 0 && (
            <div className="py-16 text-center">
              <Package className="mx-auto size-12 text-muted-foreground/30" />
              <p className="mt-3 text-lg font-medium text-foreground">
                No products yet
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Products will appear here once added
              </p>
            </div>
          )}

          {/* Product grid */}
          {!isLoading && !isError && displayProducts.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
              {displayProducts.map((product: any) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-black/5"
                >
                  <div className="relative aspect-square overflow-hidden bg-secondary/60 dark:bg-zinc-800/40">
                    {product.image?.url ? (
                      <Image
                        src={product.image.url}
                        alt={product.name}
                        fill
                        className="object-contain p-5 mix-blend-multiply transition-transform duration-500 group-hover:scale-105 sm:p-7 dark:mix-blend-normal"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package className="size-12 text-muted-foreground/20 sm:size-16" />
                      </div>
                    )}

                    <Badge
                      variant={product.inStock ? "default" : "destructive"}
                      className="absolute left-3 top-3 text-[10px] font-semibold"
                    >
                      {product.inStock ? "In Stock" : "Out of Stock"}
                    </Badge>
                  </div>

                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <h3 className="line-clamp-2 text-sm font-semibold leading-tight text-card-foreground transition-colors group-hover:text-primary">
                      {product.name}
                    </h3>

                    <p className="mt-auto font-mono text-[11px] text-muted-foreground">
                      <span className="font-semibold">SKU:</span>{" "}
                      {product.partNumber}
                    </p>

                    {product.category && (
                      <p className="text-[11px] text-muted-foreground/70">
                        <span className="font-semibold">Category:</span>{" "}
                        {product.category.name}
                      </p>
                    )}
                  </div>
                </Link>
              ))}

              {displayProducts.length < 4 && (
                <div
                  className={`group relative flex min-h-[280px] flex-col justify-end overflow-hidden rounded-2xl ${sourcingCardSpan}`}
                >
                  <Image
                    src="/2.jpg"
                    alt=""
                    fill
                    aria-hidden
                    sizes="(max-width: 1024px) 100vw, 75vw"
                    className="object-cover object-[70%_center] transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/20" />

                  <div className="relative p-6 sm:p-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                      Sourcing Support
                    </p>
                    <h3 className="mt-2 max-w-sm text-xl font-bold text-white sm:text-2xl">
                      Can&apos;t find the part you need?
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/70">
                      Share your machine model or part number and our team will
                      confirm availability, pricing and delivery.
                    </p>
                    <Link
                      href="/contact"
                      className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Request a Quote
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

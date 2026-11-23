"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Package } from "lucide-react";
import { useCategory } from "@/hooks/use-category";
import { Skeleton } from "@/components/ui/skeleton";
import SectionHeading from "./SectionHeading";

const DISPLAY_LIMIT = 8;

export default function HomeCategory() {
  const { categories, isLoading, isError } = useCategory();

  const displayCategories = useMemo(
    () => categories.slice(0, DISPLAY_LIMIT),
    [categories],
  );

  return (
    <section className="relative w-full border-t border-border bg-white py-14 lg:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Products"
          title="Wide Range of Spare Parts"
          description="Browse our most-requested categories, built for backhoe loaders and heavy-duty construction machinery."
          action={
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              View All Products
              <ArrowRight className="size-4 text-primary transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          }
        />

        <div className="mt-8 lg:mt-10">
          {/* Loading */}
          {isLoading && (
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-xl border border-border bg-card"
                >
                  <Skeleton className="aspect-[4/3] w-full rounded-none" />
                  <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3.5">
                    <div className="w-full space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-2.5 w-1/3" />
                    </div>
                    <Skeleton className="size-8 shrink-0 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {isError && (
            <div className="py-12 text-center">
              <Package className="mx-auto size-12 text-muted-foreground/40" />
              <p className="mt-3 text-lg font-medium text-destructive">
                Categories Not Found
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Please try again later
              </p>
            </div>
          )}

          {/* Empty */}
          {!isLoading && !isError && categories.length === 0 && (
            <div className="py-12 text-center">
              <Package className="mx-auto size-12 text-muted-foreground/30" />
              <p className="mt-3 text-lg font-medium text-foreground">
                No categories yet
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Categories will appear here once added
              </p>
            </div>
          )}

          {/* Category grid */}
          {!isLoading && !isError && displayCategories.length > 0 && (
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-6">
              {displayCategories.map((cat: any) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg hover:shadow-black/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#f4f6f8]">
                    {cat.image?.url ? (
                      <Image
                        src={cat.image.url}
                        alt={cat.name}
                        fill
                        className="object-contain p-5 mix-blend-multiply transition-transform duration-500 group-hover:scale-105 sm:p-6 dark:mix-blend-normal"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package className="size-10 text-muted-foreground/25 sm:size-12" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 items-center justify-between gap-3 border-t border-border bg-white px-3.5 py-3 sm:px-4">
                    <div className="min-w-0">
                      <h3 className="truncate text-[13px] font-bold text-card-foreground sm:text-sm">
                        {cat.name}
                      </h3>
                      {cat.products?.length > 0 && (
                        <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                          {cat.products.length}{" "}
                          {cat.products.length === 1 ? "Part" : "Parts"}
                        </p>
                      )}
                    </div>

                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

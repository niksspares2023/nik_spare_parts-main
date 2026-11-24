"use client";
import React from "react";
import PageBanner from "./PageBanner";
import { useCategory } from "@/hooks/use-category";
import Link from "next/link";
import Image from "next/image";
import { Skeleton } from "../ui/skeleton";
import { ArrowRight, PackageSearch } from "lucide-react";

export default function ProductsCategory() {
  const { categories, isError, isLoading } = useCategory();
  return (
    <div className="w-full px-4 py-6">
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-10">
        {/* Banner */}
        <PageBanner
          eyebrow="Product Categories"
          title="Product Categories"
          titleYellow
          description="Choose a category to see all parts built for backhoe loaders and heavy-duty construction machinery."
        />

        <div className="mt-8 grid gap-4 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
          {isError && <p className="text-destructive">Categories Not Found!</p>}
          {isLoading &&
            Array.from({ length: 8 }).map((_, i) => (
              <CategorySkeleton key={i} />
            ))}
          {!isError && !isLoading && (!categories || categories.length === 0) && (
            <div className="col-span-full flex flex-col items-center justify-center py-16 px-6">
              <div className="size-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <PackageSearch className="size-8 text-muted-foreground/50" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground">No categories yet</h3>
              <p className="text-muted-foreground mt-1 max-w-sm text-center">
                Categories will appear here once they're created in the dashboard.
              </p>
            </div>
          )}
          {!isError &&
            categories?.map((c: any) => (
              <Link
                key={c.id}
                href={`/products?category=${c.slug}`}
                className="group"
              >
                <div className="relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                  <div className="aspect-square relative bg-muted overflow-hidden">
                    {c.image?.url ? (
                      <Image
                        src={c.image.url}
                        alt={c.name}
                        fill
                        className="object-contain p-6 group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Image
                          src="/fallback.jpg"
                          alt="category image"
                          fill
                          className="object-contain p-4 opacity-50"
                        />
                      </div>
                    )}
                    <ArrowRight
                      className="absolute bottom-2 right-2 size-5 rounded-full border border-white/20 bg-black/40 text-white transition-opacity group-hover:opacity-100"
                      aria-hidden
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-border px-3 py-2.5 sm:px-4">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-card-foreground sm:text-base">
                        {c.name}
                      </h3>
                      {c.products?.length > 0 && (
                        <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                          {c.products.length} part{c.products.length === 1 ? "" : "s"}
                        </p>
                      )}
                    </div>
                    <span className="flex shrink-0 size-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}

function CategorySkeleton() {
  return (
    <div className="relative flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="aspect-square bg-muted">
        <Skeleton className="h-full w-full opacity-40" />
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border px-3 py-2.5">
        <div className="min-w-0 space-y-1">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-2.5 w-1/3" />
        </div>
        <Skeleton className="size-8 shrink-0 rounded-full" />
      </div>
    </div>
  );
}

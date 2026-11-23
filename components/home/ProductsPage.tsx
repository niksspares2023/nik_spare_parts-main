"use client";
import { useMemo, useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { RiMenuFold4Line } from "react-icons/ri";
import { Search, X, Package, ArrowRight } from "lucide-react";
import PageBanner from "./PageBanner";
import { Card, CardContent } from "../ui/card";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { useCategory } from "@/hooks/use-category";
import { useProduct } from "@/hooks/use-product";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Skeleton } from "../ui/skeleton";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import Link from "next/link";

export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams?.get("category") ?? "";
  const searchQuery = searchParams?.get("search") ?? "";

  const [inputValue, setInputValue] = useState(searchQuery);

  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  const {
    categories,
    isError: catError,
    isLoading: catLoading,
  } = useCategory();
  const { products, isError: prodError, isLoading: prodLoading } = useProduct();

  const updateParams = useCallback(
    (params: Record<string, string>) => {
      const next = new URLSearchParams(searchParams?.toString() ?? "");
      Object.entries(params).forEach(([key, value]) => {
        if (value) next.set(key, value);
        else next.delete(key);
      });
      const qs = next.toString();
      router.push(qs ? `/products?${qs}` : "/products");
    },
    [router, searchParams],
  );

  const handleCategoryChange = useCallback(
    (slug: string) => {
      setInputValue("");
      updateParams({ category: slug, search: "" });
    },
    [updateParams],
  );

  useEffect(() => {
    if (inputValue === searchQuery) return;
    const timer = setTimeout(() => {
      updateParams({ search: inputValue });
    }, 400);
    return () => clearTimeout(timer);
  }, [inputValue, searchQuery, updateParams]);

  const handleClearAll = () => {
    setInputValue("");
    router.push("/products");
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p: any) => {
      if (activeCategory && p.category?.slug !== activeCategory) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.partNumber.toLowerCase().includes(q) ||
          p.OEMPartNumber.toLowerCase().includes(q) ||
          p.JCBPartNumber.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, activeCategory, searchQuery]);

  const categoryRadioGroup = (
    <RadioGroup
      value={activeCategory}
      onValueChange={handleCategoryChange}
      className="gap-0.5"
    >
      <div
        className="relative flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted/50 transition-colors cursor-pointer"
      >
        <RadioGroupItem value="" id="all" />
        <Label htmlFor="all" className="cursor-pointer flex-1 text-sm">
          All
        </Label>
      </div>
      {categories?.map((cat: any) => (
        <div key={cat.id} className="relative flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted/50 transition-colors cursor-pointer">
          <RadioGroupItem value={cat.slug} id={cat.slug} />
          <Label htmlFor={cat.slug} className="cursor-pointer flex-1 text-sm">
            {cat.name}
          </Label>
          {cat.products?.length > 0 && (
            <span className="text-xs text-muted-foreground tabular-nums">
              {cat.products.length}
            </span>
          )}
        </div>
      ))}
    </RadioGroup>
  );

  const filtersActive = activeCategory || searchQuery;
  const isLoading = prodLoading || catLoading;

  return (
    <div className="w-full px-4 py-6">
      <div className="max-w-7xl mx-auto w-full">
        {/* Banner */}
        <PageBanner
          eyebrow="Spare Parts Catalog"
          title="JCB Spare Parts"
          titleYellow
          description="Browse our most-requested categories, built for backhoe loaders and heavy-duty construction machinery. Filter by category or search by name or part number."
          secondary={
            <span>
              {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} available
            </span>
          }
        />

        <div className="mt-10 flex lg:flex-row flex-col gap-10">
          {/* Mobile: filter trigger bar */}
          <div className="lg:hidden flex items-center justify-between border rounded-xl p-3 shadow-sm">
            <Sheet>
              <SheetTrigger asChild>
                <div className="flex items-center gap-2 cursor-pointer">
                  <RiMenuFold4Line className="size-6 hover:text-primary shrink-0" />
                  <p className="font-medium text-sm">Filter by Category</p>
                </div>
              </SheetTrigger>
              <SheetContent side="left" className="px-4">
                <SheetHeader>
                  <SheetTitle>Categories</SheetTitle>
                </SheetHeader>
                <div className="mt-4">
                  {catLoading ? (
                    <div className="space-y-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Skeleton key={i} className="h-8 w-full" />
                      ))}
                    </div>
                  ) : catError ? (
                    <p className="text-sm text-destructive">
                      Failed to load categories
                    </p>
                  ) : (
                    categoryRadioGroup
                  )}
                </div>
                {filtersActive && (
                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={handleClearAll}
                      className="text-xs text-primary hover:underline shrink-0"
                    >
                      Clear all
                    </button>
                  </div>
                )}
              </SheetContent>
            </Sheet>
            {filtersActive && (
              <button
                onClick={handleClearAll}
                className="text-xs text-primary hover:underline shrink-0"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Desktop: sticky sidebar */}
          <div className="hidden lg:flex flex-col gap-2 border border-border rounded-xl p-4 w-72 shrink-0 h-fit sticky top-6">
            <div className="text-base font-semibold border-b border-border pb-2 mb-2">
              Filter by Category
            </div>
            {catLoading ? (
              <div className="space-y-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-6 w-full" />
                ))}
              </div>
            ) : catError ? (
              <p className="text-sm text-destructive">Failed to load categories</p>
            ) : (
              categoryRadioGroup
            )}
          </div>

          {/* Products */}
          <div className="flex-1 min-w-0 space-y-6">
            {/* Search toolbar */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="size-4 text-muted-foreground" />
              </div>
              <Input
                placeholder="Search by name or part number..."
                className="pl-9 pr-10 h-10 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              {inputValue && (
                <button
                  onClick={() => {
                    setInputValue("");
                    updateParams({ search: "" });
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            {/* Active filter badges */}
            {filtersActive && (
              <div className="mt-4 flex items-center gap-2 flex-wrap">
                <span className="text-xs text-muted-foreground">Filters:</span>
                {activeCategory && (
                  <Badge variant="secondary" className="gap-1 text-xs">
                    {categories?.find((c: any) => c.slug === activeCategory)
                      ?.name ?? activeCategory}
                    <button onClick={() => updateParams({ category: "" })}>
                      <X className="size-3" />
                    </button>
                  </Badge>
                )}
                {searchQuery && (
                  <Badge variant="secondary" className="gap-1 text-xs">
                    &ldquo;{searchQuery}&rdquo;
                    <button
                      onClick={() => {
                        setInputValue("");
                        updateParams({ search: "" });
                      }}
                    >
                      <X className="size-3" />
                    </button>
                  </Badge>
                )}
                <button
                  onClick={handleClearAll}
                  className="ml-auto text-xs text-primary hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Loading */}
            {isLoading && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <Skeleton className="aspect-square w-full rounded-none" />
                    <CardContent className="p-4 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                      <Skeleton className="h-3 w-1/3" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Error */}
            {!isLoading && prodError && (
              <div className="mt-6 text-center py-16">
                <p className="text-destructive text-lg">Failed to load products</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Please try again later
                </p>
              </div>
            )}

            {/* Empty */}
            {!isLoading && !prodError && filteredProducts.length === 0 && (
              <div className="mt-6 text-center py-16 space-y-3">
                <Package className="size-16 mx-auto text-muted-foreground/30" />
                <p className="text-lg font-medium">No products found</p>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  {searchQuery && activeCategory
                    ? `No products matching "${searchQuery}" in this category.`
                    : searchQuery
                      ? `No products matching "${searchQuery}".`
                      : activeCategory
                        ? "No products in this category yet."
                        : "No products available yet."}
                </p>
                {filtersActive && (
                  <button
                    onClick={handleClearAll}
                    className="text-sm text-primary hover:underline"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            )}

            {/* Results */}
            {!isLoading && !prodError && filteredProducts.length > 0 && (
              <div className="mt-4 space-y-4">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredProducts.length} product
                  {filteredProducts.length !== 1 ? "s" : ""}
                  {activeCategory &&
                    ` in ${categories?.find((c: any) => c.slug === activeCategory)?.name ?? activeCategory}`}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProducts.map((product: any) => (
                    <Link key={product.id} href={`/products/${product.slug}`}>
                      <Card className="overflow-hidden group cursor-pointer">
                        <div className="aspect-square relative bg-muted">
                          {product.image?.url ? (
                            <Image
                              src={product.image.url || "/fallback.jpg"}
                              alt={product.name}
                              fill
                              className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full">
                              <Package className="size-16 text-muted-foreground/30" />
                            </div>
                          )}
                        </div>
                        <CardContent className="px-2 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-semibold text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                              {product.name}
                            </h3>
                            <Badge
                              variant={
                                product.inStock ? "default" : "destructive"
                              }
                              className="shrink-0 text-[10px] px-1.5 py-0"
                            >
                              {product.inStock ? "In Stock" : "Out of Stock"}
                            </Badge>
                          </div>
                          <p className="text-xs">
                            <span className="font-semibold">SKU:</span>{" "}
                            {product.partNumber}
                          </p>
                          {product.category && (
                            <p className="text-xs">
                              <span className="font-semibold">Category:</span>{" "}
                              {product.category.name}
                            </p>
                          )}
                          <ArrowRight className="absolute right-2 bottom-2 size-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

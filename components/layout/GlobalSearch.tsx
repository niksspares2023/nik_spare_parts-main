"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "../ui/input";
import { TbSettingsSearch } from "react-icons/tb";
import { Button } from "../ui/button";
import { useProduct } from "@/hooks/use-product";
import { Search, Package } from "lucide-react";

type ProductResult = {
  id: string;
  name: string;
  partNumber: string;
  category?: { name: string } | null;
  image?: { url: string } | null;
};

export default function GlobalSearch() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [open, setOpen] = useState(false);
  const { products } = useProduct();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const filtered = (products as ProductResult[]).filter((p) => {
    if (!debouncedSearch.trim()) return false;
    const q = debouncedSearch.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.partNumber.toLowerCase().includes(q) ||
      p.category?.name.toLowerCase().includes(q)
    );
  });

  const handleSearch = () => {
    if (!search.trim()) return;
    router.push(`/products?search=${encodeURIComponent(search.trim())}`);
    setSearch("");
    setOpen(false);
  };

  const handleSelect = (product: ProductResult) => {
    router.push(`/products?search=${encodeURIComponent(product.partNumber)}`);
    setSearch("");
    setOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-5xl lg:block hidden"
    >
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />

        <Input
          placeholder="Search products..."
          className="pl-9 pr-12 h-10 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            if (e.target.value.trim()) setOpen(true);
            else setOpen(false);
          }}
          onFocus={() => {
            if (debouncedSearch.trim() && filtered.length > 0) setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />

        <Button
          onClick={handleSearch}
          className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 h-8"
          variant="ghost"
          size="sm"
          type="button"
        >
          <TbSettingsSearch size={18} />
        </Button>
      </div>

      {open && (
        <div className="absolute top-full mt-1.5 w-full bg-popover border rounded-xl shadow-xl overflow-hidden z-50">
          {filtered.length > 0 ? (
            <ul className="py-1 max-h-72 overflow-y-auto">
              {filtered.slice(0, 8).map((product) => (
                <li key={product.id}>
                  <button
                    onClick={() => handleSelect(product)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-muted/50 transition-colors text-left"
                  >
                    <div className="size-8 rounded-md border bg-muted flex items-center justify-center shrink-0 overflow-hidden">
                      {product.image?.url ? (
                        <img
                          src={product.image.url}
                          alt=""
                          className="size-full object-cover"
                        />
                      ) : (
                        <Package className="size-4 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {product.partNumber}
                        {product.category?.name && (
                          <> &middot; {product.category.name}</>
                        )}
                      </p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : debouncedSearch.trim() ? (
            <div className="py-8 text-center text-muted-foreground">
              <Search className="size-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No products found</p>
              <p className="text-xs mt-0.5">Try a different search term</p>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Package } from "lucide-react";
import { ImWhatsapp } from "react-icons/im";
import AutoBreadcrumb from "../layout/AutoBreadcrumb";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import ProductInquiryDialog from "./ProductInquiryDialog";

export default function SingleProductPage({
  product,
}: {
  product: {
    id: string;
    name: string;
    slug: string;
    partNumber: string;
    JCBPartNumber: string;
    OEMPartNumber: string;
    description: string;
    inStock: boolean;
    image: { url: string; name: string } | null;
    category: { id: string; name: string; slug: string } | null;
  } | null;
}) {
  const [inquiryOpen, setInquiryOpen] = useState(false);

  if (!product) {
    return (
      <div className="w-full px-4 py-6">
        <div className="max-w-7xl mx-auto w-full text-center py-20">
          <Package className="size-20 mx-auto text-muted-foreground/30" />
          <h2 className="mt-6 text-2xl font-bold text-foreground sm:text-3xl">
            Product not found
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            This product doesn&apos;t exist or has been removed.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowLeft className="size-4" />
            Browse all products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full px-4 py-6">
      <div className="max-w-7xl mx-auto">
        <AutoBreadcrumb />

        <div className="mt-6 mb-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Products
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Image */}
          <div className="lg:col-span-6">
            <div className="aspect-square relative bg-muted rounded-xl overflow-hidden shadow-sm">
              {product.image?.url ? (
                <Image
                  src={product.image.url}
                  alt={product.name}
                  fill
                  className="object-contain p-8"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <Package className="size-28 text-muted-foreground/30" />
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            <div>
              <div className="flex items-start justify-between gap-3">
                <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">
                  {product.name}
                </h1>
                <Badge
                  variant={product.inStock ? "default" : "destructive"}
                  className="shrink-0 text-xs px-2.5 py-0.5"
                >
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </Badge>
              </div>
              {product.category && (
                <Link
                  href={`/products?category=${product.category.slug}`}
                  className="mt-1 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {product.category.name} <ArrowRight className="size-3.5" />
                </Link>
              )}
            </div>

            {/* Part info */}
            <div className="border-t border-border pt-6 space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                Part Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <PartTile label="Part Number">{product.partNumber}</PartTile>
                <PartTile label="JCB Part Number">
                  {product.JCBPartNumber}
                </PartTile>
                <PartTile label="OEM Part Number" smColSpan2>
                  {product.OEMPartNumber}
                </PartTile>
              </div>
            </div>

            {/* Description */}
            <div className="border-t border-border pt-6 space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                Description
              </h2>
              <p className="text-sm leading-relaxed text-foreground/80 whitespace-pre-wrap">
                {product.description}
              </p>
            </div>

            <div className="border-t border-border pt-6 flex flex-col sm:flex-row gap-3">
              <Button onClick={() => setInquiryOpen(true)} className="">
                <ShoppingCartIcon className="size-4" />
                Request a Quote
              </Button>

              <Button asChild className="bg-green-500 hover:bg-green-300">
                <a
                  href={`https://wa.me/919990013518?text=${encodeURIComponent(`Hi, I'm interested in "${product.name}" (Part: ${product.partNumber}). Please provide more details.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ImWhatsapp className="size-4" />
                  Order on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>

        <ProductInquiryDialog
          open={inquiryOpen}
          onOpenChange={setInquiryOpen}
          product={{
            id: product.id,
            name: product.name,
            partNumber: product.partNumber,
          }}
        />
      </div>
    </div>
  );
}

function PartTile({
  label,
  children,
  smColSpan2,
}: {
  label: string;
  children: string;
  smColSpan2?: boolean;
}) {
  return (
    <div
      className={`bg-muted/50 rounded-lg p-3.5 sm:col-span-2`}
      style={{ gridColumn: smColSpan2 ? "span 2" : undefined }}
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 font-mono text-sm font-medium">{children}</p>
    </div>
  );
}

function ShoppingCartIcon({ className }: { className?: string }) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M3 1L9.3575 5.64229L9.26148 6H16L18.4326 7.46537L17.5326 10L18 14L2 14L2.46738 10L1.56738 7.46537L3.99996 5.99996L3.90395 5.64228L3 1ZM12 13L10 13L10 7L12 7L12 13ZM17 11L16 11L16 15L2 15L2 11L1 11L1 14L19 14L19 11L17 11ZM6 13L8 13L8 7L6 7L6 13Z"
        fill="currentColor"
      />
    </svg>
  );
}

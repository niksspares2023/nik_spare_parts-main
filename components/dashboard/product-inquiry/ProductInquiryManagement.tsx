"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/layout/DataTable";
import { useProductInquiry } from "@/hooks/use-product-inquiry";
import { Trash2, Eye, ExternalLink, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  stock: number;
  message: string;
  createdAt: Date;
  product: {
    name: string;
    partNumber: string;
    slug: string;
  } | null;
};

export default function ProductInquiryManagement() {
  const { inquiries, isLoading, isError, deleteInquiry: deleteMutation } =
    useProductInquiry();

  const [viewInquiry, setViewInquiry] = useState<Inquiry | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMutation.mutateAsync(deleteId);
      setDeleteId(null);
    } catch (_error) {}
  };

  const columns = useMemo<ColumnDef<Inquiry>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Customer",
        cell: ({ row }) => (
          <div className="flex flex-col text-sm">
            <span className="font-medium">{row.original.name}</span>
            <span className="text-muted-foreground text-xs">
              {row.original.email}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "product.name",
        header: "Product",
        cell: ({ row }) => {
          const p = row.original.product;
          return p ? (
            <div className="flex flex-col text-sm">
              <span>{p.name}</span>
              <span className="text-muted-foreground text-xs font-mono">
                {p.partNumber}
              </span>
            </div>
          ) : (
            <span className="text-muted-foreground text-sm">
              Unknown product
            </span>
          );
        },
      },
      {
        accessorKey: "stock",
        header: "Quantity",
        cell: ({ row }) => (
          <Badge variant="secondary" className="text-xs">
            {row.original.stock}
          </Badge>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "Date",
        cell: ({ row }) => (
          <span className="text-xs text-muted-foreground whitespace-nowrap">
            {new Date(row.original.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        ),
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <div className="text-right flex items-center justify-end gap-2" data-no-row-click>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setViewInquiry(row.original)}
            >
              <Eye className="size-4" />
            </Button>
            <Button
              variant="destructive"
              size="icon"
              onClick={() => setDeleteId(row.original.id)}
              disabled={deleteMutation.isPending}
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ),
        enableSorting: false,
        enableHiding: false,
      },
    ],
    [deleteMutation.isPending],
  );

  return (
    <>
      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-2xl font-bold">
              Product Inquiries
            </CardTitle>
            <CardDescription>
              View and manage product inquiry submissions
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          {isError ? (
            <div className="py-10 text-center text-destructive">
              Failed to load inquiries
            </div>
          ) : (
            <DataTable
              columns={columns}
              data={inquiries}
              isLoading={isLoading}
              searchable
              searchPlaceholder="Search by name, email, or product..."
              showColumnToggle
              onRowClick={(row) => setViewInquiry(row)}
            />
          )}
        </CardContent>
      </Card>

      <Dialog
        open={!!viewInquiry}
        onOpenChange={(open) => {
          if (!open) setViewInquiry(null);
        }}
      >
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Package className="size-5" />
              Inquiry from {viewInquiry?.name}
            </DialogTitle>
            <DialogDescription>
              Received{" "}
              {viewInquiry &&
                new Date(viewInquiry.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
            </DialogDescription>
          </DialogHeader>

          {viewInquiry && (
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-4 rounded-lg bg-muted p-4 text-sm">
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Email
                  </span>
                  <p className="font-medium truncate">{viewInquiry.email}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Phone
                  </span>
                  <p className="font-medium">{viewInquiry.phone || "N/A"}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Quantity
                  </span>
                  <p className="font-medium">{viewInquiry.stock}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Product
                  </span>
                  <p className="font-medium truncate">
                    {viewInquiry.product?.name ?? "Unknown"}
                  </p>
                  {viewInquiry.product && (
                    <p className="font-mono text-xs text-muted-foreground mt-0.5">
                      {viewInquiry.product.partNumber}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-muted-foreground text-xs uppercase tracking-wider">
                  Message
                </span>
                <p className="text-sm leading-relaxed whitespace-pre-wrap rounded-lg border p-4">
                  {viewInquiry.message}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => {
                    window.location.href = `mailto:${viewInquiry.email}`;
                  }}
                >
                  <ExternalLink className="size-3" />
                  Reply via Email
                </Button>

                {viewInquiry.product && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    asChild
                  >
                    <Link
                      href={`/products/${viewInquiry.product.slug}`}
                      target="_blank"
                    >
                      <ExternalLink className="size-3" />
                      View Product
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!deleteId}
        onOpenChange={(open) => {
          if (!open) setDeleteId(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Product Inquiry</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this inquiry? This action cannot
              be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

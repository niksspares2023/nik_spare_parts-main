"use client";

import { useMemo, useState } from "react";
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
import { useDealerInquiry } from "@/hooks/use-dealer-inquiry";
import { Trash2, Eye, ExternalLink, Handshake } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type DealerInquiry = {
  id: string;
  fullName: string;
  businessName: string;
  businessType: string;
  productCategory: string;
  phone: string;
  email: string;
  location: string;
  monthlySalesVolume: string;
  preferredContact: string;
  createdAt: Date;
};

export default function DealerInquiryManagement() {
  const { inquiries, isLoading, isError, deleteInquiry: deleteMutation } =
    useDealerInquiry();

  const [viewInquiry, setViewInquiry] = useState<DealerInquiry | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMutation.mutateAsync(deleteId);
      setDeleteId(null);
    } catch (_error) {}
  };

  const columns = useMemo<ColumnDef<DealerInquiry>[]>(
    () => [
      {
        accessorKey: "fullName",
        header: "Applicant",
        cell: ({ row }) => (
          <div className="flex flex-col text-sm">
            <span className="font-medium">{row.original.fullName}</span>
            <span className="text-muted-foreground text-xs">
              {row.original.businessType}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "businessName",
        header: "Business",
        cell: ({ row }) => (
          <span className="text-sm font-medium">
            {row.original.businessName}
          </span>
        ),
      },
      {
        accessorKey: "email",
        header: "Contact",
        cell: ({ row }) => (
          <div className="flex flex-col text-sm">
            <span>{row.original.email}</span>
            <span className="text-muted-foreground text-xs">
              {row.original.phone}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "location",
        header: "Location",
        cell: ({ row }) => (
          <span className="text-sm">{row.original.location}</span>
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
              Dealer Inquiries
            </CardTitle>
            <CardDescription>
              View and manage dealer application submissions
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
              searchPlaceholder="Search by name, business, or location..."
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
              <Handshake className="size-5" />
              Dealer Application from {viewInquiry?.fullName}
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
                    Full Name
                  </span>
                  <p className="font-medium truncate">
                    {viewInquiry.fullName}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Business Name
                  </span>
                  <p className="font-medium truncate">
                    {viewInquiry.businessName}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Business Type
                  </span>
                  <p className="font-medium">{viewInquiry.businessType}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Product Category
                  </span>
                  <p className="font-medium">
                    {viewInquiry.productCategory}
                  </p>
                </div>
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
                  <p className="font-medium">{viewInquiry.phone}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Location
                  </span>
                  <p className="font-medium">{viewInquiry.location}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Monthly Sales Volume
                  </span>
                  <p className="font-medium">
                    {viewInquiry.monthlySalesVolume}
                  </p>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Preferred Contact Method
                  </span>
                  <p className="font-medium">
                    {viewInquiry.preferredContact}
                  </p>
                </div>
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
            <DialogTitle>Delete Dealer Inquiry</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this application? This action
              cannot be undone.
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

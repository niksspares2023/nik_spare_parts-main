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
import { useContact } from "@/hooks/use-contact";
import { Trash2, Mail, Eye, ExternalLink } from "lucide-react";

type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: Date;
};

export default function ContactManagement() {
  const { contacts, isLoading, isError, deleteContact: deleteMutation } =
    useContact();

  const [viewContact, setViewContact] = useState<Contact | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMutation.mutateAsync(deleteId);
      setDeleteId(null);
    } catch (_error) {}
  };

  const columns = useMemo<ColumnDef<Contact>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Name",
        cell: ({ row }) => (
          <span className="font-medium">{row.original.name}</span>
        ),
      },
      {
        accessorKey: "email",
        header: "Contact",
        cell: ({ row }) => (
          <div className="flex flex-col text-sm">
            <span>{row.original.email}</span>
            {row.original.phone && (
              <span className="text-muted-foreground text-xs">
                {row.original.phone}
              </span>
            )}
          </div>
        ),
      },
      {
        accessorKey: "message",
        header: "Message",
        cell: ({ row }) => (
          <p className="truncate text-sm text-muted-foreground max-w-xs">
            {row.original.message}
          </p>
        ),
        enableSorting: false,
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
              onClick={() => setViewContact(row.original)}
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
              Contact Messages
            </CardTitle>
            <CardDescription>
              View and manage contact form submissions
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          {isError ? (
            <div className="py-10 text-center text-destructive">
              Failed to load contacts
            </div>
          ) : (
            <DataTable
              columns={columns}
              data={contacts}
              isLoading={isLoading}
              searchable
              searchPlaceholder="Search by name, email, or message..."
              showColumnToggle
              onRowClick={(row) => setViewContact(row)}
            />
          )}
        </CardContent>
      </Card>

      <Dialog
        open={!!viewContact}
        onOpenChange={(open) => {
          if (!open) setViewContact(null);
        }}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Mail className="size-5" />
              Message from {viewContact?.name}
            </DialogTitle>
            <DialogDescription>
              Received{" "}
              {viewContact &&
                new Date(viewContact.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
            </DialogDescription>
          </DialogHeader>

          {viewContact && (
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-4 rounded-lg bg-muted p-4 text-sm">
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Email
                  </span>
                  <p className="font-medium truncate">{viewContact.email}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Phone
                  </span>
                  <p className="font-medium">{viewContact.phone || "N/A"}</p>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-muted-foreground text-xs uppercase tracking-wider">
                  Message
                </span>
                <p className="text-sm leading-relaxed whitespace-pre-wrap rounded-lg border p-4">
                  {viewContact.message}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => {
                    window.location.href = `mailto:${viewContact.email}`;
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
            <DialogTitle>Delete Contact Message</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this message? This action cannot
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

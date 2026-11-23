"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DataTable } from "@/components/layout/DataTable";
import UserSelectRole from "./UserSelectRole";
import UserDeleteButton from "./UserDeleteButton";
import UserAccessButton from "./UserAccessButton";
import { useUserManagement } from "@/hooks/use-user-management";
import { Role } from "@/lib/generated/prisma/enums";
import { Users } from "lucide-react";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  hasAccess: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export default function UserManagement({ session }: { session: any }) {
  const { users, isLoading, isError } = useUserManagement();

  const columns = useMemo<ColumnDef<User>[]>(
    () => {
      const cols: ColumnDef<User>[] = [
        {
          accessorKey: "name",
          header: "Name",
          cell: ({ row }) => (
            <span className="font-medium">{row.original.name}</span>
          ),
        },
        {
          accessorKey: "email",
          header: "Email",
        },
        {
          accessorKey: "role",
          header: "Role",
          cell: ({ row }) => (
            <UserSelectRole
              role={row.original.role as Role}
              userId={row.original.id}
            />
          ),
          enableSorting: false,
        },
        {
          accessorKey: "hasAccess",
          header: "Dashboard Permission",
          cell: ({ row }) => (
            <UserAccessButton
              userId={row.original.id}
              hasAccess={row.original.hasAccess}
            />
          ),
          enableSorting: false,
        },
        {
          accessorKey: "createdAt",
          header: "Created At",
          cell: ({ row }) => (
            <span className="text-sm text-muted-foreground">
              {new Date(row.original.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          ),
        },
        {
          accessorKey: "updatedAt",
          header: "Updated At",
          cell: ({ row }) => (
            <span className="text-sm text-muted-foreground">
              {new Date(row.original.updatedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          ),
        },
      ];

      if (session?.user?.role === "SUPERADMIN") {
        cols.push({
          id: "actions",
          header: "",
          cell: ({ row }) => (
            <div className="text-right" data-no-row-click>
              <UserDeleteButton userId={row.original.id} />
            </div>
          ),
          enableSorting: false,
          enableHiding: false,
        });
      }

      return cols;
    },
    [session?.user?.role],
  );

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1">
          <CardTitle className="text-2xl font-bold">User Management</CardTitle>
          <CardDescription>Manage your users here</CardDescription>
        </div>
      </CardHeader>

      <CardContent>
        {isError ? (
          <div className="py-10 text-center text-destructive">
            Failed to load users
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={users}
            isLoading={isLoading}
            searchable
            searchPlaceholder="Search by name or email..."
            showColumnToggle
          />
        )}
      </CardContent>
    </Card>
  );
}

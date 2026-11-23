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
import { useLoginLogs } from "@/hooks/use-login-logs";
import { Eye, Logs } from "lucide-react";

type LoginLog = {
  id: string;
  userId: string;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
};

export default function LoginLogs() {
  const { logs, isLoading, isError } = useLoginLogs();
  const [viewLog, setViewLog] = useState<LoginLog | null>(null);

  const columns = useMemo<ColumnDef<LoginLog>[]>(
    () => [
      {
        accessorKey: "user.name",
        header: "User",
        cell: ({ row }) => (
          <span className="text-sm font-medium">{row.original.user.name}</span>
        ),
      },
      {
        accessorKey: "user.email",
        header: "Email",
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground">
            {row.original.user.email}
          </span>
        ),
      },
      {
        accessorKey: "ipAddress",
        header: "IP Address",
        cell: ({ row }) => (
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
            {row.original.ipAddress || "—"}
          </code>
        ),
        enableSorting: false,
      },
      {
        accessorKey: "userAgent",
        header: "Device",
        cell: ({ row }) => {
          const ua = row.original.userAgent;
          if (!ua) return <span className="text-xs text-muted-foreground">—</span>;
          return (
            <div className="flex flex-col text-xs leading-tight">
              <span className="font-medium">{parseBrowser(ua)}</span>
              <span className="text-muted-foreground">{parseOS(ua)}</span>
            </div>
          );
        },
        enableSorting: false,
      },
      {
        accessorKey: "createdAt",
        header: "Date & Time",
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground whitespace-nowrap">
            {new Date(row.original.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        ),
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <div className="text-right" data-no-row-click>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setViewLog(row.original)}
            >
              <Eye className="size-4" />
            </Button>
          </div>
        ),
        enableSorting: false,
        enableHiding: false,
      },
    ],
    [],
  );

  return (
    <>
      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-2xl font-bold">Login Logs</CardTitle>
            <CardDescription>
              View all user login activity with IP, device, and status details
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          {isError ? (
            <div className="py-10 text-center text-destructive">
              Failed to load login logs
            </div>
          ) : (
            <DataTable
              columns={columns}
              data={logs}
              isLoading={isLoading}
              searchable
              searchPlaceholder="Search by name, email, or IP..."
              showColumnToggle
              onRowClick={(row) => setViewLog(row)}
            />
          )}
        </CardContent>
      </Card>

      <Dialog
        open={!!viewLog}
        onOpenChange={(open) => {
          if (!open) setViewLog(null);
        }}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Logs className="size-5" />
              Login Details — {viewLog?.user.name}
            </DialogTitle>
            <DialogDescription>
              {viewLog &&
                new Date(viewLog.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
            </DialogDescription>
          </DialogHeader>

          {viewLog && (
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-4 rounded-lg bg-muted p-4 text-sm">
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    User
                  </span>
                  <p className="font-medium truncate">{viewLog.user.name}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Email
                  </span>
                  <p className="font-medium truncate">{viewLog.user.email}</p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Role
                  </span>
                  <p className="font-medium">{viewLog.user.role}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    IP Address
                  </span>
                  <p className="font-medium font-mono mt-1">
                    {viewLog.ipAddress || "—"}
                  </p>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    Device
                  </span>
                  <p className="font-medium mt-1">
                    {viewLog.userAgent ? parseBrowser(viewLog.userAgent) : "—"}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {viewLog.userAgent ? parseOS(viewLog.userAgent) : ""}
                  </p>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">
                    User Agent
                  </span>
                  <p className="text-xs text-muted-foreground mt-1 break-words">
                    {viewLog.userAgent || "—"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function parseBrowser(ua: string): string {
  if (ua.includes("Edg")) return `Edge ${extractVersion(ua, "Edg")}`;
  if (ua.includes("Chrome")) return `Chrome ${extractVersion(ua, "Chrome")}`;
  if (ua.includes("Firefox")) return `Firefox ${extractVersion(ua, "Firefox")}`;
  if (ua.includes("Safari")) return `Safari ${extractVersion(ua, "Version")}`;
  return ua.slice(0, 40);
}

function parseOS(ua: string): string {
  if (ua.includes("Windows NT 10")) return "Windows 10";
  if (ua.includes("Windows NT 11")) return "Windows 11";
  if (ua.includes("Windows NT 6.3")) return "Windows 8.1";
  if (ua.includes("Windows NT 6.1")) return "Windows 7";
  if (ua.includes("Windows")) return "Windows";
  if (ua.includes("Mac OS X")) {
    const m = ua.match(/Mac OS X (\d+[._]\d+)/);
    return m ? `macOS ${m[1].replace("_", ".")}` : "macOS";
  }
  if (ua.includes("Android")) {
    const m = ua.match(/Android ([\d.]+)/);
    return m ? `Android ${m[1]}` : "Android";
  }
  if (ua.includes("iPhone") || ua.includes("iPad")) {
    const m = ua.match(/OS (\d+[._]\d+)/);
    return m ? `iOS ${m[1].replace("_", ".")}` : "iOS";
  }
  if (ua.includes("Linux")) return "Linux";
  return "";
}

function extractVersion(ua: string, engine: string): string {
  const idx = ua.indexOf(engine);
  if (idx === -1) return "";
  const after = ua.slice(idx + engine.length + 1);
  const match = after.match(/^[\d.]+/);
  return match ? match[0] : "";
}

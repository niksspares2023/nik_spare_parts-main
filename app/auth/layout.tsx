import { Session } from "@/lib/auth";
import { redirect } from "next/navigation";
import React from "react";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await Session();

  if (session) {
    redirect("/");
  }
  return (
    <div className="w-full h-dvh">
      <div className="flex items-center justify-center h-full px-4 max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  );
}

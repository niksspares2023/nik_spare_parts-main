import { redirect } from "next/navigation";
import React from "react";
import TwoFA from "./TwoFA";

export default function SettingsManagement({ session }: { session: any }) {
  if (!session) {
    redirect("/");
  }
  return (
    <div className="flex flex-col gap-4">
      <TwoFA />
    </div>
  );
}

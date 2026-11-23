"use client";

import { useState } from "react";

import { Switch } from "@/components/ui/switch";

import { Loader2 } from "lucide-react";

import { useUserManagement } from "@/hooks/use-user-management";

export default function UserAccessButton({
  userId,
  hasAccess,
}: {
  userId: string;
  hasAccess: boolean;
}) {
  const [checked, setChecked] = useState(hasAccess);
  const { toggleUserAccess } = useUserManagement();

  const handleToggle = async () => {
    try {
      await toggleUserAccess.mutateAsync({
        userId,
        hasAccess: !checked,
      });
      setChecked(!checked);
    } catch (_error) {
      /* toast handled by hook */
    }
  };

  return (
    <div className="flex items-center gap-2">
      {toggleUserAccess.isPending ? (
        <Loader2 className="size-4 animate-spin text-muted-foreground" />
      ) : (
        <Switch checked={checked} onCheckedChange={handleToggle} />
      )}
      <span className="text-xs text-muted-foreground">
        {checked ? "Granted" : "None"}
      </span>
    </div>
  );
}

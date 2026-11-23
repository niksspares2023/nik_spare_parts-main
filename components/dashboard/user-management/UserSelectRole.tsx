"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Role } from "@/lib/generated/prisma/enums";
import { useUserManagement } from "@/hooks/use-user-management";

export default function UserSelectRole({
  role,
  userId,
}: {
  role: Role;
  userId: string;
}) {
  const { updateUserRole } = useUserManagement();

  const handleRoleChange = (value: Role) => {
    updateUserRole.mutate({ userId, newRole: value });
  };

  return (
    <Select
      defaultValue={role}
      disabled={updateUserRole.isPending}
      onValueChange={handleRoleChange}
    >
      <SelectTrigger className="border-none focus:select-none w-40">
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value={Role.SUPERADMIN}>
          <Badge className="bg-primary text-primary-foreground">SUPERADMIN</Badge>
        </SelectItem>

        <SelectItem value={Role.ADMIN}>
          <Badge className="bg-blue-500 text-white">ADMIN</Badge>
        </SelectItem>

        <SelectItem value={Role.USER}>
          <Badge className="bg-green-500 text-white">USER</Badge>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}

"use client";

import {
  getUsers,
  updateUserRole,
  deleteUser,
  toggleUserAccess,
} from "@/actions/user-management";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { toast } from "sonner";
import { Role } from "@/lib/generated/prisma/enums";

export const USER_KEY = ["users"] as const;

export const useUserManagement = () => {
  const queryClient = useQueryClient();

  // GET USERS
  const { data, isLoading, isError } = useQuery({
    queryKey: USER_KEY,
    queryFn: async () => {
      return await getUsers();
    },
  });

  // UPDATE ROLE
  const updateRoleMutation = useMutation({
    mutationFn: async ({
      userId,
      newRole,
    }: {
      userId: string;
      newRole: Role;
    }) => {
      const result = await updateUserRole(userId, newRole);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: USER_KEY });
      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  // DELETE USER
  const deleteMutation = useMutation({
    mutationFn: async (userId: string) => {
      const result = await deleteUser(userId);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: USER_KEY });
      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  // TOGGLE ACCESS
  const toggleAccessMutation = useMutation({
    mutationFn: async ({
      userId,
      hasAccess,
    }: {
      userId: string;
      hasAccess: boolean;
    }) => {
      const result = await toggleUserAccess(userId, hasAccess);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: USER_KEY });
      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return {
    users: data?.data ?? [],
    isLoading,
    isError,
    updateUserRole: updateRoleMutation,
    deleteUser: deleteMutation,
    toggleUserAccess: toggleAccessMutation,
  };
};

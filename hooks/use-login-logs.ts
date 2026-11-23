"use client";

import { getLoginLogs, deleteLoginLog } from "@/actions/login-logs";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const LOGIN_LOGS_KEY = ["login-logs"] as const;

export const useLoginLogs = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: LOGIN_LOGS_KEY,
    queryFn: async () => {
      return await getLoginLogs();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const result = await deleteLoginLog(id);
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LOGIN_LOGS_KEY });
      toast.success("Login log deleted");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return {
    logs: data?.data ?? [],
    isLoading,
    isError,
    deleteLog: deleteMutation,
  };
};

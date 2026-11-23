"use client";

import {
  createDealerInquiry,
  getDealerInquiries,
  deleteDealerInquiry,
} from "@/actions/dealer-inquiry";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const DEALER_INQUIRY_KEY = ["dealer-inquiries"] as const;

export const useDealerInquiry = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: DEALER_INQUIRY_KEY,
    queryFn: async () => {
      return await getDealerInquiries();
    },
  });

  const createMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const result = await createDealerInquiry(formData);
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: DEALER_INQUIRY_KEY });
      toast.success(data.message);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const result = await deleteDealerInquiry(id);
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DEALER_INQUIRY_KEY });
      toast.success("Inquiry deleted");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return {
    inquiries: data?.data ?? [],
    isLoading,
    isError,
    createInquiry: createMutation.mutateAsync,
    createPending: createMutation.isPending,
    deleteInquiry: deleteMutation,
  };
};

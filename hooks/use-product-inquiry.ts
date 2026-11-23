"use client";

import {
  createProductInquiry,
  getProductInquiries,
  deleteProductInquiry,
} from "@/actions/product-inquiry";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const PRODUCT_INQUIRY_KEY = ["product-inquiries"] as const;

export const useProductInquiry = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: PRODUCT_INQUIRY_KEY,
    queryFn: async () => await getProductInquiries(),
  });

  const createMutation = useMutation({
    mutationFn: (formData: FormData) => createProductInquiry(formData),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: PRODUCT_INQUIRY_KEY });
      toast.success(data.message);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteProductInquiry(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: PRODUCT_INQUIRY_KEY });
      toast.success(data.message);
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

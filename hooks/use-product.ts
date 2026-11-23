"use client";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/actions/product";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { toast } from "sonner";

export const PRODUCT_KEY = ["products"] as const;

type ProductPayload = {
  name: string;
  partNumber: string;
  JCBPartNumber: string;
  OEMPartNumber: string;
  description: string;
  categoryId: string;
  inStock?: boolean;
  mediaStorageId?: string | null;
};

type UpdateProductPayload = ProductPayload & { id: string };

export const useProduct = () => {
  const queryClient = useQueryClient();

  // GET PRODUCTS
  const { data, isLoading, isError } = useQuery({
    queryKey: PRODUCT_KEY,
    queryFn: async () => {
      return await getProducts();
    },
  });

  // CREATE PRODUCT
  const createMutation = useMutation({
    mutationFn: async (data: ProductPayload) => {
      const result = await createProduct(data);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: PRODUCT_KEY });

      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  // UPDATE PRODUCT
  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      name,
      partNumber,
      JCBPartNumber,
      OEMPartNumber,
      description,
      categoryId,
      inStock,
      mediaStorageId,
    }: UpdateProductPayload) => {
      const result = await updateProduct(id, {
        name,
        partNumber,
        JCBPartNumber,
        OEMPartNumber,
        description,
        categoryId,
        inStock,
        mediaStorageId,
      });

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: PRODUCT_KEY });

      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  // DELETE PRODUCT
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const result = await deleteProduct(id);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: PRODUCT_KEY });

      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return {
    products: data?.data ?? [],

    isLoading,
    isError,

    createProduct: createMutation,
    updateProduct: updateMutation,
    deleteProduct: deleteMutation,
  };
};

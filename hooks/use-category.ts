"use client";

import {
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} from "@/actions/category";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { toast } from "sonner";

export const CATEGORY_KEY = ["categories"] as const;

type CategoryPayload = {
  name: string;
  mediaStorageId?: string | null;
};

type UpdateCategoryPayload = {
  id: string;
  name: string;
  mediaStorageId?: string | null;
};

export const useCategory = () => {
  const queryClient = useQueryClient();

  // GET CATEGORIES
  const { data, isLoading, isError } = useQuery({
    queryKey: CATEGORY_KEY,

    queryFn: async () => {
      return await getCategory();
    },
  });

  // CREATE CATEGORY
  const createMutation = useMutation({
    mutationFn: async (data: CategoryPayload) => {
      const result = await createCategory(data);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: CATEGORY_KEY,
      });

      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  // UPDATE CATEGORY
  const updateMutation = useMutation({
    mutationFn: async ({ id, name, mediaStorageId }: UpdateCategoryPayload) => {
      const result = await updateCategory(id, {
        name,
        mediaStorageId,
      });

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: CATEGORY_KEY,
      });

      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  // DELETE CATEGORY
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const result = await deleteCategory(id);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: CATEGORY_KEY,
      });

      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return {
    categories: data?.data ?? [],

    isLoading,
    isError,

    createCategory: createMutation,
    updateCategory: updateMutation,
    deleteCategory: deleteMutation,
  };
};

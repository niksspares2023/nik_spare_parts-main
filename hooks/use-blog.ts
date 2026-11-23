"use client";

import {
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from "@/actions/blog";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { toast } from "sonner";

export const BLOG_KEY = ["blogs"] as const;

type BlogPayload = {
  title: string;
  excerpt?: string | null;
  content: string;
  published?: boolean;
  mediaStorageId?: string | null;
};

type UpdateBlogPayload = BlogPayload & { id: string };

export const useBlog = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: BLOG_KEY,
    queryFn: async () => {
      return await getBlogs();
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: BlogPayload) => {
      const result = await createBlog(data);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: BLOG_KEY });

      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      title,
      excerpt,
      content,
      published,
      mediaStorageId,
    }: UpdateBlogPayload) => {
      const result = await updateBlog(id, {
        title,
        excerpt,
        content,
        published,
        mediaStorageId,
      });

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: BLOG_KEY });

      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const result = await deleteBlog(id);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: BLOG_KEY });

      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return {
    blogs: data?.data ?? [],

    isLoading,
    isError,

    createBlog: createMutation,
    updateBlog: updateMutation,
    deleteBlog: deleteMutation,
  };
};

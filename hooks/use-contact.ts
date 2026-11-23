"use client";

import { createContact, getContacts, deleteContact } from "@/actions/contact";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { toast } from "sonner";

export const CONTACT_KEY = ["contacts"] as const;

export const useContact = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: CONTACT_KEY,

    queryFn: async () => {
      return await getContacts();
    },
  });

  const createMutation = useMutation({
    mutationFn: (formData: FormData) => createContact(formData),

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: CONTACT_KEY,
      });

      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteContact(id),

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: CONTACT_KEY,
      });

      toast.success(data.message);
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return {
    contacts: data?.data ?? [],

    isLoading,
    isError,

    createContact: createMutation,
    deleteContact: deleteMutation,
  };
};
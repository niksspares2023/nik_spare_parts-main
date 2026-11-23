"use client";

import { useEffect } from "react";
import { toast } from "sonner";

interface AuthErrorHandlerProps {
  error?: string;
}

export default function AuthErrorHandler({ error }: AuthErrorHandlerProps) {
  useEffect(() => {
    if (!error) return;

    // Use a small timeout to ensure the Toaster is fully mounted and listening
    const timer = setTimeout(() => {
      switch (error) {
        case "account_not_linked":
          toast.error(
            "This email is already registered with another sign-in method. Please sign in using your password.",
            {
              duration: 6000,
            },
          );
          break;

        case "oauth_denied":
          toast.error("Google sign-in was cancelled.");
          break;

        default:
          toast.error("Authentication failed. Please try again.");
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [error]);

  return null;
}

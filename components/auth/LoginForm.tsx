"use client";

import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import OAuthLogin from "./OAuthLogin";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "@/lib/auth-client";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await signIn.email(
        {
          email,
          password,
        },
        {
          onSuccess: async (ctx) => {
            // Two-factor auth required
            if (ctx.data?.twoFactorRedirect) {
              router.push("/auth/two-factor-authorization");

              return;
            }

            // Normal login
            toast.success("Login successful");

            window.location.href = "/dashboard";
          },

          onError: (ctx) => {
            toast.error(ctx.error.message || "Invalid credentials!");
          },
        },
      );
    } catch (error) {
      console.error(error);

      toast.error("Something went wrong!");
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <FieldSet>
        <FieldGroup className="flex flex-col gap-4">
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>

            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              required
            />
          </Field>

          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="password">Password</FieldLabel>

              <Link
                href="/auth/reset-password"
                className="text-sm dark:text-white text-slate-500 hover:text-primary transition-colors underline-offset-4 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <div className="relative">
              <Input
                id="password"
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                type={showPassword ? "text" : "password"}
                required
                className="pr-10"
              />

              <Button
                variant="link"
                size="icon-sm"
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </Button>
            </div>
          </Field>
        </FieldGroup>
      </FieldSet>

      <Button type="submit" className="w-full">
        Login
      </Button>

      <div className="flex items-center gap-2">
        <hr className="flex-1" />
        <span className="text-sm dark:text-white text-slate-500 uppercase tracking-wider">
          OR
        </span>
        <hr className="flex-1" />
      </div>

      <OAuthLogin provider="google" />

      {/* <Link
        href="/auth/phone-login"
        className="text-sm text-center dark:text-white text-slate-500 hover:text-primary transition-colors underline-offset-4 hover:underline"
      >
        Login with phone number
      </Link> */}
    </form>
  );
}

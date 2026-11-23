"use client";

import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import { Progress } from "@/components/ui/progress";

import { toast } from "sonner";
import { signUpEmailAction } from "@/actions/resend";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import OAuthLogin from "./OAuthLogin";

export default function RegisterForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const [password, setPassword] = useState("");

  const getPasswordStrength = (password: string) => {
    let score = 0;

    if (password.length >= 8) score += 25;
    if (/[A-Z]/.test(password)) score += 25;
    if (/[0-9]/.test(password)) score += 25;
    if (/[^A-Za-z0-9]/.test(password)) score += 25;

    return score;
  };

  const strength = getPasswordStrength(password);

  const strengthLabel =
    strength <= 25
      ? "Weak"
      : strength <= 50
        ? "Medium"
        : strength <= 75
          ? "Strong"
          : "Very Strong";

  const strengthColor =
    strength <= 25
      ? "bg-red-500"
      : strength <= 50
        ? "bg-yellow-500"
        : strength <= 75
          ? "bg-blue-500"
          : "bg-green-500";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const response = await signUpEmailAction(formData);

    if (response?.error) {
      toast.error(response.error || "Something went wrong!");
      return;
    }

    if (response.success) {
      toast.success(response.message || "Registration successful!");
      router.push("/auth/login");
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <FieldSet>
        <FieldGroup className="flex flex-col gap-4">
          <Field>
            <FieldLabel>Full name</FieldLabel>

            <Input
              name="name"
              placeholder="Enter your name"
              autoComplete="off"
            />
          </Field>

          <Field>
            <FieldLabel>Email</FieldLabel>

            <Input
              name="email"
              type="email"
              required
              placeholder="Enter your email"
            />
          </Field>

          <Field>
            <FieldLabel>Password</FieldLabel>

            <div className="relative">
              <Input
                id="password"
                name="password"
                required
                className="pr-10"
                placeholder="Enter your password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Button
                type="button"
                variant="link"
                size="icon-sm"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2 top-1/2 -translate-y-1/2"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </Button>
            </div>

            {password && (
              <div className="mt-3 space-y-2">
                <Progress value={strength} className="h-2" />

                <div className="flex items-center justify-between text-sm">
                  <span>Password Strength</span>

                  <span
                    className={`font-medium ${
                      strength <= 25
                        ? "text-red-500"
                        : strength <= 50
                          ? "text-yellow-500"
                          : strength <= 75
                            ? "text-blue-500"
                            : "text-green-500"
                    }`}
                  >
                    {strengthLabel}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground">
                  Use 8+ chars, uppercase, numbers & special chars.
                </p>
              </div>
            )}
          </Field>
        </FieldGroup>
      </FieldSet>

      <Button type="submit" className="w-full">
        Register
      </Button>

      <div className="flex items-center gap-2">
        <hr className="flex-1" />

        <span className="text-sm uppercase tracking-wider text-slate-500 dark:text-white">
          OR
        </span>

        <hr className="flex-1" />
      </div>

      <OAuthLogin provider="google" />
    </form>
  );
}

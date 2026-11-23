"use client";

import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function PhoneLoginForm() {
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const sendOtp = async () => {
    setLoading(true);

    const { error } = await authClient.phoneNumber.sendOtp({
      phoneNumber: phone,
    });

    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Failed to send OTP");
      return;
    }

    toast.success("OTP sent — check your terminal for the code.");
    setOtpSent(true);
  };

  const verifyOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await authClient.phoneNumber.verify({
      phoneNumber: phone,
      code,
    });

    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Invalid OTP");
      return;
    }

    toast.success("Login successful");
    window.location.href = "/dashboard";
  };

  if (!otpSent) {
    return (
      <div className="flex flex-col gap-4">
        <FieldSet>
          <FieldGroup className="flex flex-col gap-4">
            <Field>
              <FieldLabel htmlFor="phone">Phone number</FieldLabel>
              <Input
                id="phone"
                type="tel"
                placeholder="+15551234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </Field>
          </FieldGroup>
        </FieldSet>

        <Button
          type="button"
          className="w-full"
          disabled={loading || !phone}
          onClick={sendOtp}
        >
          {loading ? "Sending..." : "Send OTP"}
        </Button>

        {/* Dev only — in production, OTP is sent via SMS (Twilio, AWS SNS, etc.) */}
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Dev mode: the OTP is printed in your server terminal, not sent via
          SMS.
        </p>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={verifyOtp}>
      <FieldSet>
        <FieldGroup className="flex flex-col gap-4">
          <Field>
            <FieldLabel htmlFor="code">Verification code</FieldLabel>
            <Input
              id="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="Enter 6-digit code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
              maxLength={6}
            />
          </Field>
        </FieldGroup>
      </FieldSet>

      <Button type="submit" className="w-full" disabled={loading || !code}>
        {loading ? "Verifying..." : "Verify & Login"}
      </Button>

      <Button
        type="button"
        variant="link"
        className="w-full"
        disabled={loading}
        onClick={() => {
          setOtpSent(false);
          setCode("");
        }}
      >
        Use a different number
      </Button>
    </form>
  );
}

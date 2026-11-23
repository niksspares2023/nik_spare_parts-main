"use client";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { twoFactor } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { ShieldCheck } from "lucide-react";

export default function TwoFAForm() {
  const [code, setCode] = useState("");
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length < 6) return toast.error("Please enter all 6 digits");

    setIsPending(true);

    const { error } = await twoFactor.verifyTotp({
      code,
      trustDevice: false,
    });

    if (error) {
      toast.error(error.message || "Invalid code, please try again.");
      setIsPending(false);
      return;
    }

    toast.success("Verified successfully!");
    window.location.href = "/dashboard";
    setIsPending(false);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <ShieldCheck className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-semibold">Two-Factor Authentication</h1>
        <p className="text-sm text-muted-foreground">
          Enter the 6-digit code from your authenticator app
        </p>
      </div>

      <form onSubmit={verify} className="flex flex-col items-center gap-6">
        <InputOTP maxLength={6} onChange={(value) => setCode(value)}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>

        <Button
          type="submit"
          className="w-full"
          disabled={isPending || code.length < 6}
        >
          {isPending ? "Verifying..." : "Verify & Continue"}
        </Button>
      </form>
    </div>
  );
}

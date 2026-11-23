"use client";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { twoFactor } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { KeyRound } from "lucide-react";
import Link from "next/link";

export default function BackupCodeForm() {
  const [code, setCode] = useState("");
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length < 11)
      return toast.error("Please enter your full backup code");

    setIsPending(true);

    const { error } = await twoFactor.verifyBackupCode({ code });

    if (error) {
      toast.error(error.message || "Invalid backup code, please try again.");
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
          <KeyRound className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-semibold">Backup Code</h1>
        <p className="text-sm text-muted-foreground">
          Enter one of your 11-character backup codes
        </p>
        <span className="text-red-400">eg: sHrVJ-xTxBW</span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-6"
      >
        <InputOTP maxLength={11} onChange={(value) => setCode(value)}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
            <InputOTPSlot index={6} />
            <InputOTPSlot index={7} />
            <InputOTPSlot index={8} />
            <InputOTPSlot index={9} />
            <InputOTPSlot index={10} />
          </InputOTPGroup>
        </InputOTP>

        <Button
          type="submit"
          className="w-full"
          disabled={isPending || code.length < 11}
        >
          {isPending ? "Verifying..." : "Verify & Continue"}
        </Button>
      </form>
    </div>
  );
}

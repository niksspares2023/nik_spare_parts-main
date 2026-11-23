"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { twoFactor, useSession } from "@/lib/auth-client";
import { ShieldCheck, ShieldOff, Lock, KeyRound, QrCode, Smartphone, Copy, Download, Check } from "lucide-react";
import { useState } from "react";
import { RiLoader2Fill } from "react-icons/ri";
import { toast } from "sonner";
import QRCode from "react-qr-code";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function TwoFA() {
  const { data: session, isPending: isSessionPending } = useSession();
  const is2FAEnabled = session?.user?.twoFactorEnabled;

  const [step, setStep] = useState<"idle" | "setup" | "backupCodes">("idle");
  const [totpURI, setTotpURI] = useState("");
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleEnable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return toast.error("Please enter your password!");
    setIsPending(true);

    const { data, error } = await twoFactor.enable({ password });

    if (error) {
      toast.error(error.message || "Failed to enable 2FA");
    } else {
      setTotpURI(data?.totpURI || "");
      setBackupCodes(data?.backupCodes || []);
      setStep("setup");
    }

    setIsPending(false);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return toast.error("Please enter the verification code");
    setIsPending(true);

    const { error } = await twoFactor.verifyTotp({ code });

    if (error) {
      toast.error(error.message || "Invalid verification code");
    } else {
      toast.success("Two-factor authentication enabled successfully!");
      setStep("backupCodes");
      setCode("");
    }

    setIsPending(false);
  };

  const handleDisable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return toast.error("Please enter your password");
    setIsPending(true);

    const { error } = await twoFactor.disable({ password });

    if (error) {
      toast.error(error.message || "Failed to disable 2FA");
    } else {
      toast.success("Two-factor authentication disabled");
      setPassword("");
      setBackupCodes([]);
    }

    setIsPending(false);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setStep("idle");
      setTotpURI("");
      setCode("");
      setPassword("");
      setBackupCodes([]);
      setIsCopied(false);
    }
  };

  const copyBackupCodes = () => {
    if (backupCodes.length === 0) return;
    navigator.clipboard.writeText(backupCodes.join("\n"));
    setIsCopied(true);
    toast.success("Backup codes copied to clipboard!");
    setTimeout(() => setIsCopied(false), 2000);
  };

  const downloadBackupCodes = () => {
    if (backupCodes.length === 0) return;
    const element = document.createElement("a");
    const file = new Blob(
      [
        `TWO-FACTOR AUTHENTICATION BACKUP CODES\n`,
        `=====================================\n`,
        `Store these codes securely. Each code can only be used once.\n\n`,
        backupCodes.join("\n"),
        `\n\nGenerated on: ${new Date().toLocaleString()}`
      ],
      { type: "text/plain" }
    );
    element.href = URL.createObjectURL(file);
    element.download = "two-factor-backup-codes.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("Backup codes downloaded!");
  };

  return (
    <>
      <Card className="overflow-hidden border border-border/50 shadow-md">
        <CardHeader className="border-b bg-muted/20 pb-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                {is2FAEnabled ? (
                  <ShieldCheck className="h-5 w-5 text-emerald-500" />
                ) : (
                  <ShieldOff className="h-5 w-5 text-muted-foreground" />
                )}
                Two-Factor Authentication (2FA)
              </CardTitle>
              <CardDescription>
                Add an extra layer of security to your account
              </CardDescription>
            </div>
            <div>
              {is2FAEnabled ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Active
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                  Inactive
                </span>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <div className="grid gap-6 md:grid-cols-[1fr_200px]">
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Two-factor authentication protects your account by requiring an additional verification code when you sign in. We support standard TOTP applications like Google Authenticator, Microsoft Authenticator, or 1Password.
              </p>

              <form onSubmit={is2FAEnabled ? handleDisable : handleEnable} className="space-y-4 max-w-md">
                <div className="space-y-2">
                  <Label htmlFor="twofa-password-input" className="text-sm font-medium">
                    Confirm your password to proceed
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground/70" />
                    <Input
                      id="twofa-password-input"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-9"
                      required
                    />
                  </div>
                </div>

                {is2FAEnabled ? (
                  <Button
                    type="submit"
                    variant="destructive"
                    disabled={isPending}
                    className="w-full sm:w-auto"
                  >
                    {isPending ? (
                      <>
                        <RiLoader2Fill className="mr-2 h-4 w-4 animate-spin" />
                        Disabling...
                      </>
                    ) : (
                      "Disable 2FA"
                    )}
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={isPending}
                    className="w-full sm:w-auto"
                  >
                    {isPending ? (
                      <>
                        <RiLoader2Fill className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Enable 2FA"
                    )}
                  </Button>
                )}
              </form>
            </div>

            <div className="hidden md:flex flex-col items-center justify-center p-4 border border-dashed rounded-lg bg-muted/10 text-center">
              <KeyRound className="h-10 w-10 text-muted-foreground/60 mb-2" />
              <span className="text-xs font-semibold text-muted-foreground">Secure Authentication</span>
              <p className="text-[10px] text-muted-foreground/80 mt-1 max-w-[150px]">
                TOTP standard keeps credentials local on your device.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 2FA Dialog */}
      <Dialog open={step !== "idle"} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-md">
          {step === "setup" ? (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5 text-primary" />
                  Set up Two-Factor Authentication
                </DialogTitle>
                <DialogDescription>
                  Scan the QR code below and enter the verification code.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 py-4">
                <div className="flex flex-col items-center gap-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>Scan with your Authenticator App</span>
                  </div>
                  {totpURI && (
                    <div className="p-4 bg-white border rounded-lg shadow-sm">
                      <QRCode value={totpURI} size={160} />
                    </div>
                  )}
                </div>

                <form onSubmit={handleVerify} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="verification-code-input" className="text-center block text-sm font-medium">
                      Verification Code
                    </Label>
                    <Input
                      id="verification-code-input"
                      placeholder="000000"
                      value={code}
                      maxLength={6}
                      onChange={(e) => setCode(e.target.value)}
                      className="text-center text-lg tracking-[0.5em] font-mono"
                      required
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleOpenChange(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={isPending}
                      className="flex-1"
                    >
                      {isPending ? (
                        <>
                          <RiLoader2Fill className="mr-2 h-4 w-4 animate-spin" />
                          Verifying...
                        </>
                      ) : (
                        "Verify & Enable"
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-emerald-600">
                  <ShieldCheck className="h-5 w-5" />
                  Save Your Backup Codes
                </DialogTitle>
                <DialogDescription>
                  If you lose access to your primary device, you can use these single-use recovery codes to log in. Store them in a secure place.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {backupCodes.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 p-4 bg-muted/50 rounded-lg border font-mono text-sm tracking-wider text-center">
                    {backupCodes.map((codeStr, idx) => (
                      <div key={idx} className="p-1.5 bg-background rounded border border-border/40 shadow-xs">
                        {codeStr}
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={copyBackupCodes}
                    className="flex-1 gap-2"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-500" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Codes
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={downloadBackupCodes}
                    className="flex-1 gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Download (.txt)
                  </Button>
                </div>

                <div className="pt-2 border-t">
                  <Button
                    type="button"
                    onClick={() => handleOpenChange(false)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    I Have Saved These Codes
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

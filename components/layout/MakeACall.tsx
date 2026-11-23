"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Phone, X, Store, Truck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Field,
  FieldLabel,
  FieldContent,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { createCallback } from "@/actions/callback";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export default function MakeACall() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pathname = usePathname();

  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsPending(true);

    const form = e.currentTarget as HTMLFormElement;
    const data = new FormData(form);

    try {
      const res = await createCallback(data);
      if (!res.success) {
        setError(res.message);
        return;
      }
      form.reset();
      setIsOpen(false);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <>
      <motion.div
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40"
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 1.5,
        }}
      >
        <motion.button
          onClick={() => setIsOpen(true)}
          className={cn(
            "flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground",
            "rounded-l-xl pl-3 pr-4 py-3 cursor-pointer",
            "shadow-lg shadow-primary/30",
            "group",
          )}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <Phone className="size-5 shrink-0" />
          <span className="text-sm font-medium whitespace-nowrap overflow-hidden max-w-0 group-hover:max-w-[120px] transition-all duration-300 ease-in-out">
            Call Back
          </span>
        </motion.button>
      </motion.div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Phone className="size-5 text-primary" />
              Request a Call Back
            </DialogTitle>
            <DialogDescription>
              Leave your details and our team will call you back.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <Field>
              <FieldLabel>Your Name</FieldLabel>
              <FieldContent>
                <Input
                  type="text"
                  placeholder="John Doe"
                  name="name"
                  required
                />
              </FieldContent>
            </Field>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field>
                <FieldLabel>Phone Number</FieldLabel>
                <FieldContent>
                  <Input
                    type="tel"
                    placeholder="+91 99999 99999"
                    name="phone"
                    required
                  />
                </FieldContent>
              </Field>

              <Field>
                <FieldLabel>Email Address</FieldLabel>
                <FieldContent>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    name="email"
                    required
                  />
                </FieldContent>
              </Field>
            </div>

            <Field>
              <FieldLabel>I am a</FieldLabel>
              <FieldContent>
                <RadioGroup
                  name="ownerType"
                  defaultValue=""
                  className="grid grid-cols-2 gap-3"
                  required
                >
                  <Label
                    htmlFor="showroom"
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border-2 border-input p-4",
                      "cursor-pointer has-data-checked:border-primary has-data-checked:bg-primary/10",
                      "transition-colors dark:has-data-checked:bg-primary/20",
                    )}
                  >
                    <RadioGroupItem value="showroom" id="showroom" />
                    <Store className="size-6 text-muted-foreground" />
                    <span className="text-sm font-medium">Showroom Owner</span>
                  </Label>

                  <Label
                    htmlFor="machine"
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border-2 border-input p-4",
                      "cursor-pointer has-data-checked:border-primary has-data-checked:bg-primary/10",
                      "transition-colors dark:has-data-checked:bg-primary/20",
                    )}
                  >
                    <RadioGroupItem value="machine" id="machine" />
                    <Truck className="size-6 text-muted-foreground" />
                    <span className="text-sm font-medium">Machine Owner</span>
                  </Label>
                </RadioGroup>
              </FieldContent>
            </Field>

            <Field>
              <FieldLabel>Location</FieldLabel>
              <FieldContent>
                <Input
                  type="text"
                  placeholder="City, State"
                  name="location"
                  required
                />
              </FieldContent>
            </Field>

            {error && <FieldError>{error}</FieldError>}

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsOpen(false)}
                disabled={isPending}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer shadow-lg shadow-primary/25"
              >
                {isPending ? "Submitting..." : "Request Call Back"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

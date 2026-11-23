"use client";

import { useState } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useProductInquiry } from "@/hooks/use-product-inquiry";

export default function ProductInquiryDialog({
  open,
  onOpenChange,
  product,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: {
    id: string;
    name: string;
    partNumber: string;
  };
}) {
  const { createInquiry, createPending } = useProductInquiry();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget as HTMLFormElement;
    const data = new FormData(form);

    data.set("productId", product.id);

    try {
      await createInquiry(data);
      form.reset();
      onOpenChange(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Product Inquiry</DialogTitle>
          <DialogDescription>
            Interested in{" "}
            <span className="font-medium text-foreground">
              {product.name}
            </span>
            ? Fill in your details and we&apos;ll get back to you.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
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
          </div>

          <Field>
            <FieldLabel>Quantity Needed</FieldLabel>
            <FieldContent>
              <Input
                type="number"
                min="1"
                placeholder="1"
                name="stock"
                required
              />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Message</FieldLabel>
            <FieldContent>
              <Textarea
                rows={4}
                placeholder="Tell us more about your requirements..."
                name="message"
                required
              />
            </FieldContent>
          </Field>

          {error && <FieldError>{error}</FieldError>}

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={createPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createPending}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold cursor-pointer shadow-lg shadow-primary/25"
            >
              {createPending ? "Submitting..." : "Submit Inquiry"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

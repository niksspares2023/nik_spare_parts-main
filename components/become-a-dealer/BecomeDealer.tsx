"use client";

import { useState } from "react";
import {
  Phone,
  CheckCircle,
  ShieldCheck,
  Package,
  TrendingUp,
  Megaphone,
  Award,
} from "lucide-react";
import {
  Field,
  FieldLabel,
  FieldContent,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDealerInquiry } from "@/hooks/use-dealer-inquiry";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Reliable Products",
    text: "We provide OEM-quality parts that are built for exceptional durability and performance, ensuring customer satisfaction.",
  },
  {
    icon: Package,
    title: "Top-Selling Range",
    text: "Gain access to in-demand products, including Hydraulic Breakers and fast-moving excavator parts.",
  },
  {
    icon: TrendingUp,
    title: "Competitive Pricing",
    text: "Enjoy attractive pricing models that help you maximize profits and grow your business.",
  },
  {
    icon: Megaphone,
    title: "Marketing Support",
    text: "Benefit from exclusive branding materials, promotional resources, and dedicated assistance to help you succeed.",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    text: "Be part of a trusted network that spans India and 40+ countries globally, backed by decades of reliability.",
  },
];

export default function BecomeDealer() {
  const { createInquiry, createPending } = useDealerInquiry();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget as HTMLFormElement;
    const data = new FormData(form);

    try {
      await createInquiry(data);
      form.reset();
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  if (success) {
    return (
      <div className="w-full px-4 py-20">
        <div className="max-w-lg mx-auto text-center flex flex-col items-center gap-6">
          <div className="size-20 rounded-full bg-green-50 dark:bg-green-950/20 flex items-center justify-center">
            <CheckCircle className="size-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-black text-gray-900 dark:text-white">
            Application Submitted!
          </h2>
          <p className="text-gray-600 dark:text-zinc-400 leading-relaxed">
            Thank you for your interest in becoming a dealer. Our team will
            review your application and get back to you within 24 hours.
          </p>
          <Button
            onClick={() => setSuccess(false)}
            variant="outline"
            className="mt-4"
          >
            Submit Another Application
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full relative overflow-hidden">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 sm:py-28">
        <div className="absolute inset-0 bg-[url('/2.jpg')] bg-cover bg-center bg-no-repeat opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-primary/20 backdrop-blur-sm rounded-full text-xs font-semibold tracking-wide text-primary border border-primary/30 mb-6">
            <Award className="size-3.5" />
            Join Our Network
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] mb-6">
            Welcome to the{" "}
            <span className="text-primary">
              Niks Parts
            </span>{" "}
            Family!
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            With over 30 years of expertise and a presence in 40+ countries,
            Robot is a trusted leader in JCB backhoe parts. Join our 150+ strong
            dealer network and bring high-quality, OEM-standard products to
            customers in your region.
          </p>
        </div>
      </div>

      {/* Benefits */}
      <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20">
        <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800/80 rounded-2xl shadow-xl p-8 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white text-center mb-8">
            Why Partner With Us?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="flex gap-4 p-4 rounded-xl bg-slate-50 dark:bg-zinc-800/50 hover:bg-primary/10 dark:hover:bg-primary/15 transition-colors"
                >
                  <div className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg shrink-0 h-fit">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-900 dark:text-white mb-1">
                      {b.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
                      {b.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA + Form */}
      <div className="max-w-7xl mx-auto px-4 py-16 sm:py-20">
        <div className="text-center mb-10">
          <p className="text-gray-600 dark:text-zinc-400 text-lg max-w-2xl mx-auto">
            Take the first step to success today. Fill out the form below, and
            let&rsquo;s discuss how we can grow together!
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 text-sm text-primary font-semibold">
            <Phone className="size-4" />
            Or you can make a call right now!
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800/80 rounded-2xl shadow-xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field>
                  <FieldLabel>
                    Full Name <span className="text-red-500">*</span>
                  </FieldLabel>
                  <FieldContent>
                    <Input
                      type="text"
                      placeholder="Rajesh Kumar"
                      name="fullName"
                      required
                    />
                  </FieldContent>
                </Field>
                <Field>
                  <FieldLabel>
                    Business Name <span className="text-red-500">*</span>
                  </FieldLabel>
                  <FieldContent>
                    <Input
                      type="text"
                      placeholder="Kumar Earthmovers"
                      name="businessName"
                      required
                    />
                  </FieldContent>
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field>
                  <FieldLabel>
                    Business Type <span className="text-red-500">*</span>
                  </FieldLabel>
                  <FieldContent>
                    <Select name="businessType" required>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select business type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Retailer">Retailer</SelectItem>
                        <SelectItem value="Wholesaler">Wholesaler</SelectItem>
                        <SelectItem value="Distributor">Distributor</SelectItem>
                        <SelectItem value="Exporter">Exporter</SelectItem>
                        <SelectItem value="Service Provider">
                          Service Provider
                        </SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </FieldContent>
                </Field>
                <Field>
                  <FieldLabel>
                    Product Category <span className="text-red-500">*</span>
                  </FieldLabel>
                  <FieldContent>
                    <Select name="productCategory" required>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select product category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Hydraulic Breakers">
                          Hydraulic Breakers
                        </SelectItem>
                        <SelectItem value="Engine Parts">
                          Engine Parts
                        </SelectItem>
                        <SelectItem value="Undercarriage Parts">
                          Undercarriage Parts
                        </SelectItem>
                        <SelectItem value="Electrical Parts">
                          Electrical Parts
                        </SelectItem>
                        <SelectItem value="Transmission Parts">
                          Transmission Parts
                        </SelectItem>
                        <SelectItem value="Filters">Filters</SelectItem>
                        <SelectItem value="All Categories">
                          All Categories
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </FieldContent>
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field>
                  <FieldLabel>
                    Phone Number <span className="text-red-500">*</span>
                  </FieldLabel>
                  <FieldContent>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-sm text-muted-foreground">
                        +91
                      </span>
                      <Input
                        type="tel"
                        placeholder="99999 99999"
                        name="phone"
                        required
                        className="rounded-l-none"
                      />
                    </div>
                  </FieldContent>
                </Field>
                <Field>
                  <FieldLabel>
                    Email <span className="text-red-500">*</span>
                  </FieldLabel>
                  <FieldContent>
                    <Input
                      type="email"
                      placeholder="rajesh@example.com"
                      name="email"
                      required
                    />
                  </FieldContent>
                </Field>
              </div>

              <Field>
                <FieldLabel>
                  Location <span className="text-red-500">*</span>
                </FieldLabel>
                <FieldContent>
                  <Input
                    type="text"
                    placeholder="City, State"
                    name="location"
                    required
                  />
                </FieldContent>
              </Field>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field>
                  <FieldLabel>
                    Monthly Sales Volume <span className="text-red-500">*</span>
                  </FieldLabel>
                  <FieldContent>
                    <Select name="monthlySalesVolume" required>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select monthly sales" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Under ₹1L">
                          Under ₹1,00,000
                        </SelectItem>
                        <SelectItem value="₹1L - ₹5L">
                          ₹1,00,000 - ₹5,00,000
                        </SelectItem>
                        <SelectItem value="₹5L - ₹10L">
                          ₹5,00,000 - ₹10,00,000
                        </SelectItem>
                        <SelectItem value="₹10L - ₹25L">
                          ₹10,00,000 - ₹25,00,000
                        </SelectItem>
                        <SelectItem value="₹25L+">Above ₹25,00,000</SelectItem>
                      </SelectContent>
                    </Select>
                  </FieldContent>
                </Field>
                <Field>
                  <FieldLabel>
                    Preferred Contact Method{" "}
                    <span className="text-red-500">*</span>
                  </FieldLabel>
                  <FieldContent>
                    <Select name="preferredContact" required>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select contact method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Call">Call</SelectItem>
                        <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                        <SelectItem value="Email">Email</SelectItem>
                      </SelectContent>
                    </Select>
                  </FieldContent>
                </Field>
              </div>

              {error && <FieldError>{error}</FieldError>}

              <Button
                type="submit"
                disabled={createPending}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-lg shadow-primary/25 border-0 h-12 text-base cursor-pointer"
              >
                {createPending ? "Submitting..." : "Submit Application"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

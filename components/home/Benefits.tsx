import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Trophy,
  GraduationCap,
  Megaphone,
  ShoppingCart,
  ShieldCheck,
  BadgeCheck,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const benefits = [
  {
    icon: Trophy,
    title: "Established Brand Recognition",
    description:
      "Niks is a recognized and trusted name in the JCB parts industry, known for consistent quality and dependable supply. Our brand reputation helps both dealers and exporters build credibility instantly — whether selling across the counter or across borders.",
  },
  {
    icon: GraduationCap,
    title: "Support & Training",
    description:
      "Dealers receive structured training and ongoing support to operate confidently and efficiently. From product knowledge to sales guidance, our team helps you perform at your best.",
  },
  {
    icon: Megaphone,
    title: "Marketing & Dealer Support",
    description:
      "Niks invests in brand promotion and dealer support to help drive local demand. You benefit from professional marketing materials and brand-led campaigns designed to bring customers to you.",
  },
  {
    icon: ShoppingCart,
    title: "Group Purchasing Power",
    description:
      "As part of a franchise, you can often take advantage of group purchasing power to negotiate better deals on supplies and equipment, which can help reduce your operating costs.",
  },
  {
    icon: ShieldCheck,
    title: "Reduced Risk",
    description:
      "Franchises often have a lower risk of failure compared to independent businesses because of the proven business model and support provided by the franchisor.",
  },
];

const advantages = [
  "Competitive export pricing",
  "High-volume supply capability",
  "Stable sourcing",
];

export default function Benefits() {
  return (
    <section className="relative w-full overflow-hidden bg-secondary py-16 dark:bg-zinc-950/40 lg:py-24">
      {/* Decorative blur */}
      <div className="pointer-events-none absolute right-1/4 top-0 size-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 size-96 rounded-full bg-amber-500/5 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <SectionHeading
          eyebrow="Why Nikspares"
          title="Why Choose Nikspares?"
          description="A proven parts partner with the stock, pricing and support to help dealers and fleets grow."
          action={
            <Link
              href="/become-a-dealer"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Become a Dealer
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          }
          className="mb-12"
        />

        {/* Logo + Advantages Row */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative group max-w-[220px] w-full">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-amber-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
              <div className="relative rounded-2xl border border-border/70 bg-card p-4 shadow-md">
                <Image
                  src="/logo.jpeg"
                  alt="Niks Spares"
                  width={400}
                  height={400}
                  className="aspect-square w-full rounded-xl object-contain"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-card-foreground">
                <BadgeCheck className="size-5 text-primary" />
                Key Advantages
              </h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {advantages.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/10 p-4 dark:bg-primary/15"
                  >
                    <div className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                    <span className="text-sm font-semibold leading-snug text-card-foreground">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="group rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition-all hover:border-primary/40 hover:shadow-md sm:p-7"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div className="rounded-xl bg-primary/10 p-2.5 transition-transform group-hover:scale-110 dark:bg-primary/20">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <h3 className="text-base font-bold leading-snug text-card-foreground">
                    {benefit.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

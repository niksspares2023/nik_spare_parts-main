"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HiChevronDown } from "react-icons/hi2";
import { cn } from "@/lib/utils";
import SectionHeading from "./SectionHeading";

const faqItems = [
  {
    question: "What types of JCB replacement parts do you offer?",
    answer:
      "We offer a comprehensive range of JCB replacement parts including engine components, hydraulic parts, transmission parts, undercarriage parts, electrical parts, and filters. Our inventory covers all major JCB models with both genuine and high-quality aftermarket options.",
  },
  {
    question: "How can I become a Niks Spares dealer?",
    answer:
      "Becoming a dealer is straightforward. Contact our franchise team through the website or call us directly. We provide structured training, marketing support, and competitive pricing to help you succeed. Our team will guide you through the onboarding process step by step.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Yes, we ship worldwide. Our logistics network ensures timely delivery across all major markets. Shipping costs and delivery times vary depending on the destination and order size. We also offer bulk export pricing for international dealers.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We accept returns within 30 days of delivery for unused and unopened products. Parts must be in their original packaging. Custom or special-order items are non-returnable. Please contact us to initiate a return.",
  },
  {
    question: "Do you offer bulk discounts for dealers?",
    answer:
      "Yes, we offer competitive pricing for bulk orders. As a Niks dealer, you benefit from group purchasing power and volume-based discounts. Contact our sales team with your requirements and we will provide a customized quote.",
  },
  {
    question: "What kind of support do dealers receive?",
    answer:
      "Dealers receive comprehensive support including product knowledge training, sales guidance, marketing materials, and brand-led campaigns. Our team is available to help you operate confidently and efficiently from day one.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept bank transfers, UPI, and major credit cards. For established business partners and dealers, we can arrange net payment terms on a case-by-case basis.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-16 lg:py-24">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        {/* Heading */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Everything you need to know about ordering, shipping and dealer support."
          />

          <div className="mt-8 rounded-2xl border border-border/70 bg-card p-5 shadow-sm">
            <p className="text-sm font-semibold text-card-foreground">
              Still have a question?
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Our team is happy to help you find the right part.
            </p>
            <Link
              href="/contact"
              className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Contact Us
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={cn(
                  "rounded-xl border bg-card transition-all duration-200",
                  isOpen
                    ? "border-primary/40 shadow-md shadow-primary/5"
                    : "border-border/70 hover:border-border",
                )}
              >
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="pr-4 text-sm font-semibold text-card-foreground sm:text-base">
                    {item.question}
                  </span>
                  <HiChevronDown
                    className={cn(
                      "size-5 shrink-0 text-muted-foreground transition-transform duration-200",
                      isOpen && "rotate-180 text-primary",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300 ease-in-out",
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
                  )}
                >
                  <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const faqItems = [
  {
    question: "What types of JCB replacement parts do you offer?",
    answer:
      "We offer a comprehensive range of JCB replacement parts including engine components, hydraulic parts, transmission parts, undercarriage parts, electrical parts, and filters. Our inventory covers all major JCB models with both genuine and high-quality aftermarket options.",
  },
  {
    question: "How can I place an order?",
    answer:
      "You can place an order directly through our website, or contact us via phone or email. Our team will assist you in finding the right parts for your equipment and provide a competitive quote.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Yes, we ship worldwide. Our logistics network ensures timely delivery across all major markets. Shipping costs and delivery times vary depending on the destination and order size.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We accept returns within 30 days of delivery for unused and unopened products. Parts must be in their original packaging. Custom or special-order items are non-returnable. Please contact us to initiate a return.",
  },
  {
    question: "Do you offer bulk discounts?",
    answer:
      "Yes, we offer competitive pricing for bulk orders. Contact our sales team with your requirements and we will provide a customized quote with volume-based discounts.",
  },
  {
    question: "How do I know if a part is compatible with my machine?",
    answer:
      "Each product on our website lists compatible models. You can also reach out to our knowledgeable team with your machine's model and serial number, and we will verify compatibility before you order.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept bank transfers, UPI, and major credit cards. For established business partners, we can arrange net payment terms on a case-by-case basis.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="faq" className="w-full scroll-mt-24">
      {/* Accordion */}
      <div className="border-t border-border">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={index} className="border-b border-border">
              <h3>
                <button
                  type="button"
                  id={`faq-trigger-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => toggle(index)}
                  className="group flex w-full cursor-pointer items-start gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:gap-5"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-[12px] font-extrabold tabular-nums text-primary-foreground sm:size-10 sm:text-[13px]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={cn(
                      "flex-1 pt-1.5 text-[15px] font-bold leading-snug transition-colors sm:pt-2 sm:text-base",
                      isOpen
                        ? "text-primary"
                        : "text-foreground group-hover:text-primary",
                    )}
                  >
                    {item.question}
                  </span>

                  <ChevronDown
                    aria-hidden
                    className={cn(
                      "mt-2 size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:text-primary",
                      isOpen && "rotate-180 text-primary",
                    )}
                  />
                </button>
              </h3>

              <div
                id={`faq-panel-${index}`}
                role="region"
                aria-labelledby={`faq-trigger-${index}`}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <p className="pb-5 pl-[3.25rem] pr-2 text-sm leading-relaxed text-muted-foreground sm:pl-[3.75rem] sm:pr-8 sm:text-[15px]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Still have questions */}
      <div className="mt-10 overflow-hidden rounded-xl bg-navy">
        <div className="flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Mail className="size-5" strokeWidth={1.9} />
            </span>
            <div>
              <h3 className="text-lg font-bold text-navy-foreground">
                Still Have Questions?
              </h3>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-white/70">
                Our team is ready to help you find the right part for your
                machine.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-navy md:self-auto"
          >
            Contact Us
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}

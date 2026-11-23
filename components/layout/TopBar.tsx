"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, Truck } from "lucide-react";

export default function TopBar() {
  const pathname = usePathname();

  if (pathname.includes("/auth") || pathname.includes("/dashboard"))
    return null;

  return (
    <div className="hidden h-9 w-full bg-[var(--navy)] lg:block [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-primary">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-2 whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-white/55 xl:flex">
            <Truck className="size-3.5 text-primary" strokeWidth={1.75} />
            Quality Spare Parts &middot; Worldwide Delivery
          </span>

          <span aria-hidden className="hidden h-3 w-px bg-white/15 xl:block" />

          <Link
            href="/become-a-dealer"
            className="whitespace-nowrap text-[11.5px] font-medium text-white/75 transition-colors hover:text-primary"
          >
            Become A Dealer
          </Link>

          <span aria-hidden className="h-3 w-px bg-white/15" />

          <Link
            href="/contact"
            className="whitespace-nowrap text-[11.5px] font-medium text-white/75 transition-colors hover:text-primary"
          >
            Request A Quote
          </Link>
        </div>

        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5 whitespace-nowrap text-[11.5px] font-medium text-white/70">
            <Phone className="size-3.5 text-primary" strokeWidth={1.75} />
            <Link href="tel:+919990013518" className="transition-colors hover:text-primary">
              9990013518
            </Link>
            <span aria-hidden className="text-white/25">/</span>
            <Link href="tel:+918351069465" className="transition-colors hover:text-primary">
              8351069465
            </Link>
          </span>

          <span className="flex items-center gap-1.5 whitespace-nowrap text-[11.5px] font-medium text-white/70">
            <Mail className="size-3.5 text-primary" strokeWidth={1.75} />
            <Link
              href="mailto:niksspares2023@gmail.com"
              className="transition-colors hover:text-primary"
            >
              niksspares2023@gmail.com
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}

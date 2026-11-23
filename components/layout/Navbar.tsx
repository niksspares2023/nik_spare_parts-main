"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu } from "lucide-react";
import GlobalSearch from "./GlobalSearch";
import HomeNavbar from "./HomeNavbar";

export default function Navbar() {
  const pathname = usePathname();

  if (pathname.includes("/auth") || pathname.includes("/dashboard"))
    return null;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 supports-[backdrop-filter]:bg-white/85 supports-[backdrop-filter]:backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:h-[80px] lg:gap-6 lg:px-8">
        {/* Logo */}
        <div className="flex flex-1 items-center">
          <Link
            href="/"
            className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            aria-label="Niks Spares — home"
          >
            <Image
              src="/logo.jpeg"
              alt="Niks Spares"
              width={190}
              height={52}
              priority
              className="h-9 w-auto lg:h-12"
            />
          </Link>
        </div>

        {/* Desktop navigation */}
        <div className="hidden shrink-0 lg:block">
          <HomeNavbar />
        </div>

        {/* Actions */}
        <div className="flex flex-1 items-center justify-end gap-2 lg:gap-3">
          <div className="hidden w-[240px] shrink-0 xl:block">
            <GlobalSearch />
          </div>

          <Link
            href="/contact"
            className="hidden h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:inline-flex"
          >
            <FileText className="size-4" strokeWidth={2} />
            Request a Quote
          </Link>

          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-primary/50 hover:bg-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[88vw] max-w-sm overflow-y-auto border-r border-border bg-white"
            >
              <SheetHeader className="border-b border-border p-4">
                <SheetTitle>
                  <Link href="/" aria-label="Niks Spares — home">
                    <Image
                      src="/logo.jpeg"
                      alt="Niks Spares"
                      width={190}
                      height={52}
                      className="h-9 w-auto"
                    />
                  </Link>
                </SheetTitle>
              </SheetHeader>

              {/* Search stays reachable on mobile */}
              <div className="px-4 [&>div]:block [&>div]:w-full [&>div]:max-w-none">
                <GlobalSearch />
              </div>

              <HomeNavbar isSheet />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

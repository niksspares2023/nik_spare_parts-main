"use client";

import Image from "next/image";
import Link from "next/link";
import { HiMapPin, HiPhone, HiEnvelope } from "react-icons/hi2";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  // Hide footer on authenticated/dashboard pages
  if (pathname.includes("/auth") || pathname.includes("/dashboard"))
    return null;

  return (
    <footer className="w-full bg-[var(--navy)] text-white [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-primary">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Info */}
          <div className="flex flex-col gap-6 sm:col-span-2 lg:col-span-4 lg:pr-8">
            <Link
              href="/"
              className="w-fit rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              aria-label="Niks Spares — home"
            >
              <Image
                src="/logo-white.png"
                alt="Niks Spares"
                width={220}
                height={60}
                className="h-10 w-auto"
              />
            </Link>

            <p className="max-w-sm text-base leading-relaxed text-white/70">
              Worldwide quality supplier of new replacement parts for JCB®
              equipment and engines. Premium parts, exceptional service, fast
              fulfillment.
            </p>

            {/* Contact Location */}
            <div className="flex items-start gap-3">
              <HiMapPin className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="text-sm leading-relaxed text-white/70">
                Village Deha Bhupani, Near Harold Public School, Near Police
                Station, Faridabad, Haryana-121002
              </p>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3 pt-1">
              <Link
                href="https://www.instagram.com/niksspares/"
                target="_blank"
                aria-label="Niks Spares on Instagram"
                className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-primary hover:bg-primary/20"
              >
                <FaInstagram size={16} />
              </Link>
              <Link
                href="https://www.facebook.com/niksspares/" // Assuming Facebook link
                aria-label="Niks Spares on Facebook"
                className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-primary hover:bg-primary/20"
              >
                <FaFacebookF size={16} />
              </Link>
              <Link
                href="https://www.youtube.com/niksspares" // Assuming YouTube link
                aria-label="Niks Spares on YouTube"
                className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-primary hover:bg-primary/20"
              >
                <FaYoutube size={16} />
              </Link>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-bold uppercase tracking-[0.25em] text-white mb-3">
              Quick Links
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              <li className="text-sm text-white/70 transition-colors hover:text-primary">
                <Link href="/">Home</Link>
              </li>
              <li className="text-sm text-white/70 transition-colors hover:text-primary">
                <Link href="/about">About Us</Link>
              </li>
              <li className="text-sm text-white/70 transition-colors hover:text-primary">
                <Link href="/products">Products</Link>
              </li>
              <li className="text-sm text-white/70 transition-colors hover:text-primary">
                <Link href="/products/category">Categories</Link>
              </li>
              <li className="text-sm text-white/70 transition-colors hover:text-primary">
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-bold uppercase tracking-[0.25em] text-white mb-3">
              Contact Us
            </h3>
            <ul className="mt-5 flex flex-col gap-4">
              {/* Phone 1 */}
              <li className="flex items-center gap-3 text-white/70">
                <HiPhone className="size-5 shrink-0 text-primary" />
                <Link href="tel:+919990013518" className="transition-colors hover:text-primary">
                  9990013518
                </Link>
              </li>
              {/* Phone 2 */}
              <li className="flex items-center gap-3 text-white/70">
                <HiPhone className="size-5 shrink-0 text-primary" />
                <Link href="tel:+918351069465" className="transition-colors hover:text-primary">
                  8351069465
                </Link>
              </li>
              {/* Email */}
              <li className="flex items-center gap-3 text-white/70">
                <HiEnvelope className="size-5 shrink-0 text-primary" />
                <Link href="mailto:niksspares2023@gmail.com" className="break-all transition-colors hover:text-primary">
                  niksspares2023@gmail.com
                </Link>
              </li>
              {/* Address */}
              <li className="flex items-start gap-3 text-white/70 pt-2">
                <HiMapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                <span className="text-sm leading-relaxed">
                  Faridabad, Haryana, India
                </span>
              </li>
            </ul>
          </div>

          {/* About Section */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-lg font-bold uppercase tracking-[0.25em] text-white mb-3">
              Our Commitment
            </h3>
            <p className="mt-2 text-base leading-relaxed text-white/70">
              We are a leading supplier of high-quality replacement parts for
              JCB equipment, committed to excellence, reliability, and customer satisfaction.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Legal & Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} Nikspares. All rights reserved.
          </p>

          <nav aria-label="Footer Links">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
              <Link
                href="/products"
                className="text-sm text-white/70 transition-colors hover:text-primary"
              >
                Products
              </Link>
              <Link
                href="/about"
                className="text-sm text-white/70 transition-colors hover:text-primary"
              >
                About
              </Link>
              <Link
                href="/blogs"
                className="text-sm text-white/70 transition-colors hover:text-primary"
              >
                Blogs
              </Link>
              <Link
                href="/contact"
                className="text-sm text-white/70 transition-colors hover:text-primary"
              >
                Contact
              </Link>
              <span aria-hidden className="hidden h-3 w-px bg-white/15 sm:block" />
              <Link
                href="/privacy"
                className="text-sm text-white/70 transition-colors hover:text-primary"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-sm text-white/70 transition-colors hover:text-primary"
              >
                Terms of Service
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </footer>
  );
}
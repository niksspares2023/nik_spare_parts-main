import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  FileCheck2,
  Globe2,
  Handshake,
  Ship,
} from "lucide-react";

const supportItems = [
  {
    icon: Ship,
    title: "Worldwide Shipping",
    description: "Reliable freight to major ports.",
  },
  {
    icon: BadgeCheck,
    title: "Customs Support",
    description: "Clearance-ready paperwork.",
  },
  {
    icon: FileCheck2,
    title: "Documentation Assistance",
    description: "Invoices, packing lists & COO.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description: "Dedicated export account support.",
  },
];

export default function ExportSupport() {
  return (
    <section className="relative isolate w-full overflow-hidden border-t border-white/10 bg-[var(--navy)] py-14 lg:py-20">
      {/* World map + glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[url('/world-map.svg')] bg-center bg-no-repeat opacity-[0.12] [background-size:120%_auto] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 size-80 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-primary/[0.07] blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        {/* Copy */}
        <div>
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-8 shrink-0 bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-primary">
              Global Export Support
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
            Supplying Spare Parts Across the World
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
            From Faridabad to workshops and dealerships worldwide, Nikspares
            handles the paperwork, logistics and part compatibility so your
            machines keep moving.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-lg shadow-black/25 transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
            >
              Export Enquiry
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/become-a-dealer"
              className="inline-flex h-12 w-full items-center justify-center rounded-md border border-white/25 px-7 text-sm font-semibold text-white transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              Become a Dealer
            </Link>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-white/55">
            Call{" "}
            <Link
              href="tel:+919990013518"
              className="font-semibold text-white/80 transition-colors hover:text-primary"
            >
              9990013518
            </Link>{" "}
            /{" "}
            <Link
              href="tel:+918351069465"
              className="font-semibold text-white/80 transition-colors hover:text-primary"
            >
              8351069465
            </Link>{" "}
            or email{" "}
            <Link
              href="mailto:niksspares2023@gmail.com"
              className="font-semibold text-white/80 transition-colors hover:text-primary"
            >
              niksspares2023@gmail.com
            </Link>
          </p>
        </div>

        {/* Export network panel */}
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.05] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-md sm:p-6">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-primary/15 blur-3xl"
          />

          <div className="relative">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">
                  <Globe2 className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                    Export Network
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    Shipping to 25+ countries
                  </p>
                </div>
              </div>

              <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60 sm:inline-flex">
                <span className="size-1.5 rounded-full bg-primary" />
                Global
              </span>
            </div>

            <div className="mt-4 grid gap-x-4 gap-y-5 sm:grid-cols-2">
              {supportItems.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary">
                    <Icon className="size-4" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold leading-snug text-white">
                      {title}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-white/55">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

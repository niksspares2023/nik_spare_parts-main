import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Headset, Package, Tag, Truck } from "lucide-react";

const highlights = [
  { icon: Package, label: "Wide Range\nof Products" },
  { icon: Tag, label: "Competitive\nPricing" },
  { icon: Truck, label: "Reliable\nSupply" },
  { icon: Headset, label: "Expert\nSupport" },
];

export default function Hero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[var(--navy)]">
      {/* Background */}
      <Image
        src="/2.jpg"
        alt="JCB backhoe loader working on a construction site"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[68%_center] lg:object-[center_45%]"
      />

      {/* Readability overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[520px] w-full max-w-7xl items-center px-4 py-14 sm:px-6 lg:min-h-[600px] lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-8 rounded-full bg-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-primary sm:text-xs">
              High Quality Aftermarket
            </span>
          </div>

          <h1 className="mt-5 text-[1.8rem] font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-[2.6rem] lg:text-[3.25rem] lg:leading-[1.05]">
            JCB Type Spare Parts
            <span className="mt-1.5 block text-primary">
              For Heavy Duty Machines
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base lg:text-[17px]">
            We are a trusted supplier of high-quality aftermarket spare parts for
            backhoe loaders and construction machinery. Keep your machines
            running, reduce downtime and boost productivity with Nikspares.
          </p>

          <ul className="mt-8 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/50 bg-primary/10 text-primary">
                  <Icon className="size-4" strokeWidth={1.75} />
                </span>
                <span className="whitespace-pre-line text-[12px] font-medium uppercase leading-[1.25] tracking-wide text-white/85">
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg shadow-black/25 transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-7"
            >
              Explore Our Products
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/35 bg-white/5 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

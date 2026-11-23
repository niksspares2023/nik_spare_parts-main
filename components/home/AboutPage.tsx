"use client";

import Image from "next/image";
import Link from "next/link";
import Team5 from "../layout/TeamMember";
import Faq from "../layout/Faq";
import { cn } from "@/lib/utils";
import {
  Target,
  Eye,
  ShieldCheck,
  Globe,
  Calendar,
  Award,
  ArrowRight,
  Users,
  Wrench,
  Truck,
  Heart,
  Package,
  Tag,
  Headset,
  MapPin,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data                                                               */
/* ------------------------------------------------------------------ */

const stats = [
  { icon: Calendar, value: "2023", label: "Established" },
  { icon: Award, value: "100%", label: "Quality Checked" },
  { icon: Globe, value: "Global", label: "Market Reach" },
  { icon: Users, value: "1000+", label: "Happy Customers" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Quality First",
    description:
      "Every part goes through strict quality checks so your machines never stop.",
  },
  {
    icon: Wrench,
    title: "Precision Engineering",
    description:
      "Parts built to OEM tolerances for a perfect fit, every single time.",
  },
  {
    icon: Truck,
    title: "On-Time Delivery",
    description:
      "Optimized supply chain ensuring your order reaches you when promised.",
  },
  {
    icon: Heart,
    title: "Customer Focus",
    description:
      "We listen, adapt and improve constantly based on your feedback.",
  },
];

const milestones = [
  {
    year: "2023",
    title: "Founded in Faridabad",
    description:
      "Niks Spares was born with a simple mission: supply reliable JCB replacement parts at honest prices.",
  },
  {
    year: "2024",
    title: "Global Network Expansion",
    description:
      "Extended our supply chain across borders to serve partners and fleets worldwide.",
  },
  {
    year: "2025",
    title: "Zero-Defect Commitment",
    description:
      "Achieved our zero-defected-products goal through dedicated teams and tighter QC.",
  },
  {
    year: "2026",
    title: "New Horizons",
    description:
      "Scaling operations, widening inventory and deepening dealer partnerships.",
  },
];

const highlights = [
  { icon: Package, label: "Wide Range" },
  { icon: Tag, label: "Competitive Pricing" },
  { icon: Truck, label: "Reliable Supply" },
  { icon: Headset, label: "Expert Support" },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                              */
/* ------------------------------------------------------------------ */

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="h-px w-6 shrink-0 bg-primary" />
      <span
        className={cn(
          "text-[11px] font-semibold uppercase tracking-[0.3em]",
          light ? "text-white/85" : "text-primary",
        )}
      >
        {children}
      </span>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  light = false,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={cn(
          "mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[2rem]",
          light ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-3 text-sm leading-relaxed sm:text-base",
            light ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

export default function AboutPage() {
  return (
    <div className="w-full overflow-x-clip bg-background">
      {/* ---------------- Hero banner ---------------- */}
      <section className="relative isolate overflow-hidden bg-navy">
        <Image
          src="/2.jpg"
          alt="JCB backhoe loader working on a construction site"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] lg:object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15"
        />

        <div className="relative z-10 mx-auto flex min-h-[280px] w-full max-w-7xl items-center px-4 py-12 sm:px-6 sm:py-14 lg:min-h-[320px] lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <Eyebrow light>About Niks Spares</Eyebrow>

            <h1 className="mt-5 text-[1.6rem] font-extrabold uppercase leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
              Your Trusted Partner
              <span className="mt-1 block text-primary">
                in JCB Spare Parts
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Your trusted source for high-quality JCB replacement parts. Based
              in Faridabad, Haryana, we supply reliable solutions for
              construction equipment and keep an extensive inventory ready to
              keep your operations running.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- Stat strip ---------------- */}
      <div className="relative z-20 mx-auto -mt-9 w-full max-w-7xl px-4 sm:-mt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border shadow-sm sm:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 bg-card px-4 py-4 lg:px-6 lg:py-5"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Icon className="size-4" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <div className="text-lg font-extrabold leading-none text-foreground lg:text-xl">
                  {value}
                </div>
                <div className="mt-1 text-[10px] font-semibold uppercase leading-tight tracking-[0.14em] text-muted-foreground">
                  {label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------------- Who we are ---------------- */}
      <section
        aria-labelledby="story-heading"
        className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              id="story-heading"
              eyebrow="Who We Are"
              title="Why Niks Spares"
              description="A worldwide quality supplier of new replacement parts for JCB® equipment and engines."
            />

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                At Niks Spares, we not only offer premium parts but also
                exceptional service, outstanding savings, and fast, accurate
                order fulfillment.
              </p>
              <p>
                Founded in 2023, our company follows the principle of quality
                first, competitive pricing, delivering reliable products and
                trusted service to partners worldwide. Through strong
                collaboration, we support JCB machinery operators and
                manufacturers across global markets.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-border pt-6 sm:grid-cols-4">
              {highlights.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                    <Icon className="size-4" strokeWidth={1.75} />
                  </span>
                  <span className="text-xs font-semibold leading-tight text-foreground">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-border bg-card p-3">
              <div className="flex items-center justify-between border-b border-border px-2 pb-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                  Niks Spares
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Since 2023
                </span>
              </div>
              <div className="mt-3 overflow-hidden rounded-lg border border-border bg-muted p-6 sm:p-8">
                <Image
                  src="/logo.jpeg"
                  alt="Niks Spares logo"
                  width={400}
                  height={109}
                  sizes="(max-width: 1024px) 90vw, 400px"
                  priority
                  className="h-auto w-full object-contain"
                />
              </div>
              <div className="flex items-center gap-2 px-2 pt-3 text-xs text-muted-foreground">
                <MapPin className="size-3.5 shrink-0 text-primary" />
                Faridabad, Haryana, India
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Mission & Vision ---------------- */}
      <section
        aria-labelledby="purpose-heading"
        className="border-t border-border"
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            id="purpose-heading"
            eyebrow="Our Purpose"
            title="Mission & Vision"
            description="What we work towards every day — and where we are headed next."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Mission */}
            <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40">
              <div className="flex items-center gap-3 p-6 pb-5 sm:px-7">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Target className="size-5" strokeWidth={1.9} />
                </span>
                <h3 className="text-xl font-bold text-foreground">
                  Our Mission
                </h3>
              </div>

              <div className="px-6 sm:px-7">
                <div className="overflow-hidden rounded-lg border border-border bg-muted">
                  <Image
                    src="/our-mission.webp"
                    alt="Our mission illustration"
                    width={500}
                    height={300}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="space-y-3 p-6 text-sm leading-relaxed text-muted-foreground sm:p-7">
                <p>
                  Our mission is to grow our network around the globe by
                  providing the best quality products to our customers. Most
                  critical is to evolve our supply chain to bring utmost
                  efficiency and responsiveness.
                </p>
                <p>
                  By deploying our dedicated workers to give their best every
                  day, we strive for a goal of zero defected products. With the
                  amalgamation of our customer feedbacks and our team&apos;s
                  willingness towards excellence, we are heading towards new
                  horizons.
                </p>
              </div>
            </article>

            {/* Vision */}
            <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40">
              <div className="flex items-center gap-3 p-6 pb-5 sm:px-7">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Eye className="size-5" strokeWidth={1.9} />
                </span>
                <h3 className="text-xl font-bold text-foreground">
                  Our Vision
                </h3>
              </div>

              <div className="px-6 sm:px-7">
                <div className="overflow-hidden rounded-lg border border-border bg-muted">
                  <Image
                    src="/our-vision.webp"
                    alt="Our vision illustration"
                    width={500}
                    height={300}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="space-y-3 p-6 text-sm leading-relaxed text-muted-foreground sm:p-7">
                <p>
                  On time delivery and zero defected products. Our vision is to
                  provide our customers with sterling quality products with
                  on-time delivery.
                </p>
                <p>
                  We aim to optimize our supply chain network in order to
                  achieve our core mission. This is accomplished with our
                  sincerity, consistency, and persistency towards our work,
                  which is constantly improved by our customers&apos; feedback.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ---------------- Core Values ---------------- */}
      <section
        aria-labelledby="values-heading"
        className="border-t border-border"
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            id="values-heading"
            eyebrow="What Drives Us"
            title="Our Core Values"
            description="The principles that shape every part we source, every order we fulfill and every relationship we build."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/50 hover:bg-primary/[0.03]"
              >
                <span className="mb-5 flex size-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Icon className="size-5" strokeWidth={1.9} />
                </span>
                <h3 className="text-base font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Journey / Timeline ---------------- */}
      <section
        aria-labelledby="journey-heading"
        className="border-t border-border"
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                id="journey-heading"
                eyebrow="Our Journey"
                title="Milestones"
                description="From our founding in Faridabad to a growing network of partners and fleets worldwide."
              />
            </div>

            <ol className="relative lg:col-span-8 lg:max-w-2xl">
              <span
                aria-hidden
                className="absolute left-5 top-2 bottom-2 w-px bg-border"
              />
              {milestones.map(({ year, title, description }, index) => (
                <li key={year} className="relative flex gap-5 sm:gap-6">
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-extrabold tabular-nums text-primary-foreground ring-4 ring-background">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div
                    className={cn(
                      "pb-9",
                      index === milestones.length - 1 && "pb-0",
                    )}
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                      {year}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-foreground">
                      {title}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------------- Partnership CTA ---------------- */}
      <section aria-labelledby="partner-heading" className="bg-navy">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow light>Work With Us</Eyebrow>
              <h2
                id="partner-heading"
                className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Ready to partner with Niks Spares?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                Whether you need a single part or a bulk order, our team is here
                to help you keep your machines running.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
              >
                Get in Touch
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/become-a-dealer"
                className="inline-flex h-11 items-center justify-center rounded-md border border-white/30 px-6 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
              >
                Become a Dealer
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Team ---------------- */}
      <section
        aria-labelledby="team-heading"
        className="scroll-mt-24 border-y border-border bg-muted/50"
      >
        <div className="mx-auto w-full max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <SectionHeading
            id="team-heading"
            eyebrow="The People"
            title="Meet Our Team"
            description="The people sourcing, checking and shipping every order."
          />
        </div>
        <Team5 />
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section
        aria-labelledby="faq-heading"
        className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="max-w-4xl">
          <SectionHeading
            id="faq-heading"
            eyebrow="Help & Support"
            title="Frequently Asked Questions"
            description="Quick answers about our parts, ordering and delivery. Can't find what you need? Our team is one message away."
          />
          <div className="mt-8">
            <Faq />
          </div>
        </div>
      </section>
    </div>
  );
}

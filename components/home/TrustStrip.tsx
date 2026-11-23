import { BadgeCheck, Headset, ShieldCheck, Tag } from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Quality Assured",
    subtitle: "Inspected before every dispatch",
  },
  {
    icon: BadgeCheck,
    title: "Genuine Fitment",
    subtitle: "Exact-match replacement parts",
  },
  {
    icon: Tag,
    title: "Competitive Pricing",
    subtitle: "Factory-direct wholesale rates",
  },
  {
    icon: Headset,
    title: "Dedicated Support",
    subtitle: "Expert help before & after",
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Why buy from Niks Spares"
      className="w-full border-y border-border bg-[#f4f6f8]"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-4 gap-y-8 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:gap-0 lg:px-8 lg:py-9">
        {trustItems.map(({ icon: Icon, title, subtitle }) => (
          <div
            key={title}
            className="flex items-center gap-3 lg:justify-center lg:border-l lg:border-border lg:px-6 lg:first:border-l-0"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-white text-primary">
              <Icon className="size-[18px]" strokeWidth={1.75} />
            </span>

            <div className="min-w-0">
              <h3 className="text-[13px] font-bold leading-tight text-foreground">
                {title}
              </h3>
              <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                {subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

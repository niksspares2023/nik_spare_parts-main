import {
  ChevronRight,
  ClipboardCheck,
  FileText,
  MessageSquareText,
  Truck,
} from "lucide-react";

const steps = [
  {
    icon: MessageSquareText,
    title: "Enquiry",
    description: "Share the part details or your machine model with our team.",
  },
  {
    icon: ClipboardCheck,
    title: "Compatibility Check",
    description: "We confirm the exact part that fits your machine.",
  },
  {
    icon: FileText,
    title: "Quotation",
    description: "Get the best price along with a clear delivery timeline.",
  },
  {
    icon: Truck,
    title: "Dispatch",
    description: "Your order is packed securely and shipped on time.",
  },
];

export default function HowWeWork() {
  return (
    <section className="relative w-full overflow-hidden bg-[var(--navy)] py-12 lg:py-16">
      {/* Subtle industrial grid + glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 size-72 rounded-full bg-primary/[0.07] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-8 shrink-0 bg-primary" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-primary">
                How We Work
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Simple Steps to Get Your Parts
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/55 lg:text-right">
            From your first enquiry to final dispatch, we keep the process
            clear, quick and reliable.
          </p>
        </div>

        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <li
              key={title}
              className="relative flex items-start gap-3.5 lg:pr-2"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">
                <Icon className="size-5" strokeWidth={1.75} />
              </span>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/75">
                  Step {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 text-[15px] font-bold leading-snug text-white">
                  {title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/55">
                  {description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <ChevronRight
                  aria-hidden
                  className="absolute -right-[18px] top-3 hidden size-4 text-white/20 lg:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

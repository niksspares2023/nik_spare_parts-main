import Link from "next/link";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa6";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/invites/contact/?utm_content=rzdko69&bqrl=1hp4jdpbe5vuw",
    icon: FaInstagram,
    accent: "from-[#f09433] via-[#dc2743] to-[#bc1888]",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/niks.spares",
    icon: FaFacebookF,
    accent: "from-[#1877f2] to-[#166fe5]",
  },
  // {
  //   label: "YouTube",
  //   href: "https://www.youtube.com/",
  //   icon: FaYoutube,
  //   accent: "from-[#ff0000] to-[#cc0000]",
  // },
  // {
  //   label: "WhatsApp",
  //   href: "https://wa.me/919990013518",
  //   icon: FaWhatsapp,
  //   accent: "from-[#25d366] to-[#128c7e]",
  // },
];

export default function FollowUs() {
  return (
    <section
      aria-label="Follow us on social media"
      className="w-full px-4 py-14"
    >
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="relative px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
            {/* subtle background accent */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-primary/10 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-16 size-56 rounded-full bg-primary/5 blur-3xl"
            />

            <div className="relative flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between">
              {/* Heading */}
              <div className="max-w-xl text-center lg:text-left">
                <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-primary sm:text-xs">
                  <span className="h-0.5 w-8 rounded-full bg-primary" />
                  Stay Connected
                </span>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                  Follow Us on Social Media
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Get the latest arrivals, offers and machine-part tips. Join
                  our community for behind-the-scenes updates from Niks Spares.
                </p>
              </div>

              {/* Social buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                {socialLinks.map(({ label, href, icon: Icon, accent }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow us on ${label}`}
                    className="group flex flex-col items-center gap-2"
                  >
                    <span
                      className={`flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-lg transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl sm:size-16`}
                    >
                      <Icon className="size-6 sm:size-7" />
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground transition-colors group-hover:text-foreground">
                      {label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

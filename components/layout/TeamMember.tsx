"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  xUrl?: string;
  linkedinUrl?: string;
}

const teamMembers: TeamMember[] = [
  {
    id: "member-1",
    name: "Devdeep Yadav",
    role: "Co-Founder & Managing partner",
    image: "/devdeep_yadav.jpeg",
    // xUrl: "https://x.com",
    // linkedinUrl: "https://linkedin.com",
  },
  {
    id: "member-2",
    name: "Nitin Sharma",
    role: "Co-Founder & Partner",
    image: "/nitin_sharma.jpeg",
    // xUrl: "https://x.com",
    // linkedinUrl: "https://linkedin.com",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const TwitterIcon = () => (
  <svg
    width="15"
    height="14"
    viewBox="0 0 25 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path
      d="M10.558 14.078L16.313 21.75H24.771L15.276 9.089L23.176 0H19.974L13.791 7.112L8.458 0H0L9.075 12.101L0.689 21.75H3.891L10.558 14.078ZM17.521 19.333L4.833 2.417H7.25L19.938 19.333H17.521Z"
      fill="currentColor"
    />
  </svg>
);

const LinkedInIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 23 23"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path
      d="M20 0C20.663 0 21.299 0.263 21.768 0.732C22.237 1.201 22.5 1.837 22.5 2.5V20C22.5 20.663 22.237 21.299 21.768 21.768C21.299 22.237 20.663 22.5 20 22.5H2.5C1.837 22.5 1.201 22.237 0.732 21.768C0.263 21.299 0 20.663 0 20V2.5C0 1.837 0.263 1.201 0.732 0.732C1.201 0.263 1.837 0 2.5 0H20ZM19.375 19.375V12.75C19.375 11.669 18.946 10.633 18.181 9.869C17.417 9.104 16.381 8.675 15.3 8.675C14.238 8.675 13 9.325 12.4 10.3V8.912H8.912V19.375H12.4V13.213C12.4 12.25 13.175 11.463 14.137 11.463C14.602 11.463 15.047 11.647 15.375 11.975C15.703 12.303 15.887 12.748 15.887 13.213V19.375H19.375ZM4.85 6.95C5.407 6.95 5.941 6.729 6.335 6.335C6.729 5.941 6.95 5.407 6.95 4.85C6.95 3.688 6.013 2.737 4.85 2.737C4.29 2.737 3.752 2.96 3.356 3.356C2.96 3.752 2.737 4.29 2.737 4.85C2.737 6.013 3.688 6.95 4.85 6.95ZM6.588 19.375V8.912H3.125V19.375H6.588Z"
      fill="currentColor"
    />
  </svg>
);

export default function Team5() {
  return (
    <section className="w-full py-10 lg:py-14">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {teamMembers.map((member, index) => (
            <article
              key={`${member.id}-${index}`}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
            >
              <div className="relative aspect-[1192/1600] overflow-hidden bg-[var(--navy)]">
                <div
                  aria-hidden
                  className="absolute -right-8 -top-10 size-28 rounded-full border-[12px] border-primary/10 transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  aria-hidden
                  className="absolute -bottom-12 -left-8 size-24 rounded-full bg-primary/[0.06]"
                />
                <span className="absolute inset-0 flex items-center justify-center text-5xl font-black tracking-tight text-white/90 sm:text-6xl">
                  {initials(member.name)}
                </span>
                <span className="absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/30">
                  Niks Spares
                </span>
                <Image
                  src={member.image}
                  fill
                  alt={member.name}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-1.5 px-5 py-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="min-w-0 truncate text-lg font-bold text-card-foreground sm:text-xl">
                    {member.name}
                  </h3>
                  <div className="flex shrink-0 items-center gap-1">
                    {member.xUrl && (
                      <a
                        href={member.xUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on X`}
                        className={cn(
                          "flex size-6 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors",
                          "hover:border-primary hover:bg-primary hover:text-primary-foreground",
                        )}
                      >
                        <TwitterIcon />
                      </a>
                    )}
                    {member.linkedinUrl && (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className={cn(
                          "flex size-6 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors",
                          "hover:border-primary hover:bg-primary hover:text-primary-foreground",
                        )}
                      >
                        <LinkedInIcon />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground sm:text-base">
                  {member.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

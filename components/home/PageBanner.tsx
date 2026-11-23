"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Reusable full-bleed page banner that matches the home hero / About banner:
 * deep navy gradient over /2.jpg, yellow-line eyebrow, bold heading, short copy.
 */
type PageBannerProps = {
  eyebrow: string;
  title: string;
  description?: string;
  titleYellow?: boolean;
  secondary?: ReactNode; // e.g. stat pill / count rendered to the right on desktop
  cta?: ReactNode;
  className?: string;
};

export default function PageBanner({
  eyebrow,
  title,
  description,
  titleYellow = false,
  secondary,
  cta,
  className,
}: PageBannerProps) {
  return (
    <section
      className={className}
      style={{
        backgroundImage:
          "linear-gradient(to right, #0b1120 0%, rgba(11,17,32,0.82) 55%, rgba(11,17,32,0.35) 100%), url('/2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "68% center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="lg:flex lg:items-start lg:justify-between gap-6">
          <div className="max-w-2xl sm:max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 shrink-0 bg-primary" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/85 sm:text-xs">
                {eyebrow}
              </span>
            </div>

            <h1 className="mt-4 text-[2rem] font-extrabold tracking-tight text-white sm:text-3xl lg:text-[3rem] lg:leading-[1.05]">
              {" "}
              {titleYellow ? (
                <span className="block text-primary">
                  {title}
                </span>
              ) : (
                <span className="text-white">{title}</span>
              )}
            </h1>

            {description && (
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg">
                {description}
              </p>
            )}
          </div>

          {secondary && (
            <div className="flex items-center gap-3 sm:pt-2 sm:justify-end">
              <div className="flex h-9 items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80">
                {secondary}
              </div>
            </div>
          )}
        </div>

        {cta && (
          <div className="mt-10 flex flex-wrap items-center gap-3 sm:mt-12">{cta}</div>
        )}
      </div>
    </section>
  );
}

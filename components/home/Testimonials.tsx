"use client";

import { Star, Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import SectionHeading from "./SectionHeading";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Rajesh Kumar",
    company: "Bharat Construction Co.",
    location: "Faridabad, Haryana",
    avatar: "RK",
    rating: 5,
    text: "We've been sourcing JCB parts from Niks Spares for over a year now. Their inventory is vast, delivery is always on time, and the quality is exactly what we need for our fleet. Highly recommend for any construction business.",
  },
  {
    name: "Amit Singh",
    company: "Singh Earthmovers",
    location: "Lucknow, UP",
    avatar: "AS",
    rating: 5,
    text: "The team at Niks helped me find a hard-to-source hydraulic part that no one else had in stock. Competitive pricing and genuine OEM quality. They've earned a loyal customer.",
  },
  {
    name: "Priya Sharma",
    company: "Sharma Infrastructure Pvt. Ltd.",
    location: "Jaipur, Rajasthan",
    avatar: "PS",
    rating: 5,
    text: "As a dealer, the training and marketing support from Niks has been outstanding. Their brand reputation opens doors for us, and the group purchasing power gives us pricing we can compete with.",
  },
  {
    name: "Vikram Patel",
    company: "Patel Tractors & Spares",
    location: "Ahmedabad, Gujarat",
    avatar: "VP",
    rating: 4,
    text: "Bulk ordering is seamless with Niks. Their export pricing is very competitive, and the logistics team handles international shipping without any hassle. A reliable partner for our export business.",
  },
  {
    name: "Suresh Reddy",
    company: "Reddy Mining Solutions",
    location: "Hyderabad, Telangana",
    avatar: "SR",
    rating: 5,
    text: "We operate heavy machinery 24/7 and cannot afford downtime. Niks Spares ensures we get the right parts fast. Their technical support team even helped us identify the correct part number over the phone.",
  },
  {
    name: "Deepak Verma",
    company: "Verma Auto Parts",
    location: "Delhi NCR",
    avatar: "DV",
    rating: 5,
    text: "The payment terms and flexible credit options make it easy for small dealers like us to stock genuine parts. Niks has helped us grow our business significantly over the past two years.",
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`size-3.5 ${i < rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/25"}`}
      />
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section className="relative w-full overflow-hidden py-16 lg:py-24">
      {/* Decorative blurs */}
      <div className="pointer-events-none absolute -left-32 top-1/3 size-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-1/3 size-96 rounded-full bg-amber-500/5 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by Industry Leaders"
          description="Real feedback from contractors, dealers and fleet owners who rely on Nikspares to keep their machines running."
          className="mb-12"
        />

        {/* Swiper */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="!pb-14"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name}>
              <div className="flex h-full flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:p-7">
                {/* Top: avatar + name + rating */}
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground sm:size-12">
                    {t.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-card-foreground sm:text-base">
                      {t.name}
                    </h3>
                    <p className="truncate text-xs text-muted-foreground">
                      {t.company}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground/60">
                      {t.location}
                    </p>
                  </div>
                  <StarRating rating={t.rating} />
                </div>

                {/* Quote icon */}
                <Quote className="mb-2 size-6 shrink-0 text-primary/30 dark:text-primary/20" />

                {/* Text */}
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Swiper pagination custom styles */}
      <style>{`
        .swiper-pagination-bullet {
          background: var(--border) !important;
          opacity: 1 !important;
          width: 8px !important;
          height: 8px !important;
        }
        .swiper-pagination-bullet-active {
          background: var(--primary) !important;
          width: 24px !important;
          border-radius: 4px !important;
        }
      `}</style>
    </section>
  );
}

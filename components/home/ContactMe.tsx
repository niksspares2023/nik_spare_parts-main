"use client";
import Link from "next/link";
import { HiMapPin, HiPhone, HiEnvelope, HiClock } from "react-icons/hi2";
import { Field, FieldLabel, FieldContent } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useContact } from "@/hooks/use-contact";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import PageBanner from "./PageBanner";
import FollowUs from "./FollowUs";

export default function ContactMe() {
  const { createContact: createContactMutation, isLoading } = useContact();
  const [formData, setFormData] = useState(new FormData());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    const form = e.currentTarget as HTMLFormElement;
    const inputs = form.querySelectorAll("input, textarea");

    inputs.forEach((input) => {
      const inputElement = input as HTMLInputElement | HTMLTextAreaElement;
      if (inputElement.name) {
        data.append(inputElement.name, inputElement.value);
      }
    });

    await createContactMutation.mutateAsync(data);
    form.reset();
  };

  return (
    <div className="w-full px-4 py-6">
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-10">
        {/* Banner */}
        <PageBanner
          eyebrow="Help & Support"
          title="Contact Niks"
          titleYellow
          description="Have a question about our JCB replacement parts? Need a quote or help with an order? We are here to help."
          secondary={
            <ArrowRight className="size-4 text-white" />
          }
        />

        {/* Info cards + Form */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact info */}
          <div className="space-y-4">
            <ContactCard
              icon={<HiMapPin className="size-5" />}
              title="Our Address"
              lines={[
                "Village Deha Bhupani, Near Harold Public School,",
                "Near Police Station, Faridabad, Haryana-121002",
              ]}
            />
            <ContactCard
              icon={<HiPhone className="size-5" />}
              title="Phone"
              lines={[
                <Link key="p1" href="tel:+919990013518" className="text-primary hover:underline block">
                  9990013518
                </Link>,
                <Link key="p2" href="tel:+918351069465" className="text-primary hover:underline block">
                  8351069465
                </Link>,
              ]}
            />
            <ContactCard
              icon={<HiEnvelope className="size-5" />}
              title="Email"
              lines={[
                <Link
                  key="e1"
                  href="mailto:niksspares2023@gmail.com"
                  className="text-primary hover:underline block"
                >
                  niksspares2023@gmail.com
                </Link>,
              ]}
            />
            <ContactCard
              icon={<HiClock className="size-5" />}
              title="Business Hours"
              lines={[
                "Monday - Saturday: 9:00 AM - 7:00 PM",
                "Sunday: Closed",
              ]}
            />
            <div className="rounded-xl border border-border bg-muted p-4 sm:p-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
                Visit Our Workshop
              </span>
              <h3 className="mt-1 text-base font-bold text-foreground">Faridabad, Haryana</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Our parts warehouse is located near Harold Public School. Call
                ahead to confirm part availability before your visit.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="tel:+919990013518"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:border-primary transition-colors"
                >
                  <HiPhone className="size-4" /> Call Us
                </Link>
                <Link
                  href="https://wa.me/919990013518"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90"
                >
                  <span aria-hidden>💬</span> WhatsApp Us
                </Link>
              </div>
            </div>
          </div>

          {/* Message form */}
          <div className="rounded-xl border border-border bg-card shadow-sm p-6 sm:p-8">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
                Send a message
              </span>
              <h2 className="text-xl font-bold text-foreground sm:text-2xl">Send Us a Message</h2>
            </div>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field>
                  <FieldLabel>Your Name</FieldLabel>
                  <FieldContent>
                    <Input
                      type="text"
                      placeholder="John Doe"
                      name="name"
                      required
                    />
                  </FieldContent>
                </Field>
                <Field>
                  <FieldLabel>Email Address</FieldLabel>
                  <FieldContent>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      name="email"
                      required
                    />
                  </FieldContent>
                </Field>
              </div>
              <Field>
                <FieldLabel>Phone Number</FieldLabel>
                <FieldContent>
                  <Input
                    type="tel"
                    placeholder="+91 99999 99999"
                    name="phone"
                  />
                </FieldContent>
              </Field>
              <Field>
                <FieldLabel>Message</FieldLabel>
                <FieldContent>
                  <Textarea
                    rows={6}
                    placeholder="Tell us about your requirements..."
                    name="message"
                    required
                    className="h-40"
                  />
                </FieldContent>
              </Field>
              <Button
                type="submit"
                disabled={isLoading}
                className={`w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold cursor-pointer shadow-lg shadow-primary/25 gap-2 ${isLoading ? "opacity-70" : ""}`}
              >
                {isLoading ? "Sending..." : "Send Message"}
                <ArrowRight className="size-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Follow us */}
        <FollowUs />

        {/* Map strip */}
        <section className="mt-8 rounded-xl overflow-hidden shadow-sm border border-border">
          <div className="flex items-center justify-between border-b border-border bg-muted px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <HiMapPin className="size-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">Our Location</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Faridabad, Haryana, India
            </p>
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.745978779544!2d77.3847971!3d28.426920799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cc2c952a4e7a7%3A0xbd8ddb85e62acc1c!2sBhopani%2C%20Faridabad%2C%20Haryana!5e0!3m2!1sen!2sin!4v1781304135725!5m2!1sen!2sin"
            width="100%"
            height="360"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Niks Spares Location"
          />
        </section>
      </div>
    </div>
  );
}

function ContactCard({
  icon,
  title,
  lines,
}: {
  icon: React.ReactNode;
  title: string;
  lines: React.ReactNode[];
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 flex items-start gap-3 shadow-sm">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-foreground">{title}</h3>
        <div className="mt-1 text-sm leading-relaxed text-muted-foreground space-y-1">
          {lines.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

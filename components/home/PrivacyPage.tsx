import Link from "next/link";
import React from "react";
import { HiShieldCheck } from "react-icons/hi2";

export default function PrivacyPage() {
  return (
    <div className="w-full px-4 py-10">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <HiShieldCheck className="mx-auto text-primary mb-4" size={48} />
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Privacy Policy
          </h1>
          <p className="text-gray-500">Last updated: January 2026</p>
          <div className="h-1 w-20 bg-primary mx-auto mt-6 rounded-full" />
        </div>

        <div className="space-y-10">
          <Section
            title="Introduction"
            content={
              <>
                <p>
                  At{" "}
                  <span className="font-semibold text-gray-900">
                    Niks Spares
                  </span>
                  , we are committed to protecting your privacy. This Privacy
                  Policy explains how we collect, use, disclose, and safeguard
                  your information when you visit our website or purchase our
                  JCB replacement parts and equipment.
                </p>
                <p>
                  We are a worldwide quality supplier of new replacement parts
                  for JCB® equipment and engines, operating from our location in
                  Faridabad, Haryana. By using our services, you agree to the
                  terms outlined in this policy.
                </p>
              </>
            }
          />

          <Section
            title="Information We Collect"
            content={
              <>
                <p>
                  We may collect the following types of information when you use
                  our website or interact with our services:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Personal Information:</strong> Name, email address,
                    phone number, shipping address, and billing information when
                    you place an order or request a quote.
                  </li>
                  <li>
                    <strong>Business Information:</strong> Company name, GST
                    number, and business address for wholesale or dealer
                    inquiries.
                  </li>
                  <li>
                    <strong>Communication Data:</strong> Records of your
                    interactions with us, including emails, phone calls, and
                    quote requests.
                  </li>
                  <li>
                    <strong>Technical Data:</strong> IP address, browser type,
                    device information, and browsing behavior on our website.
                  </li>
                </ul>
              </>
            }
          />

          <Section
            title="How We Use Your Information"
            content={
              <>
                <p>
                  We use the collected information for the following purposes:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    To process and fulfill your orders for JCB replacement parts
                  </li>
                  <li>To provide quotes and respond to your inquiries</li>
                  <li>
                    To communicate order status, shipping updates, and delivery
                    information
                  </li>
                  <li>
                    To improve our products, services, and website experience
                  </li>
                  <li>
                    To comply with legal obligations and prevent fraudulent
                    transactions
                  </li>
                  <li>
                    To send relevant product updates and offers (with your
                    consent)
                  </li>
                </ul>
              </>
            }
          />

          <Section
            title="Information Sharing"
            content={
              <>
                <p>
                  We respect your privacy and do not sell your personal
                  information to third parties. However, we may share your
                  information with:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Shipping Partners:</strong> To deliver your orders
                    to the specified address
                  </li>
                  <li>
                    <strong>Payment Processors:</strong> To securely process
                    your transactions
                  </li>
                  <li>
                    <strong>Legal Authorities:</strong> When required by law or
                    to protect our rights
                  </li>
                </ul>
              </>
            }
          />

          <Section
            title="Data Security"
            content={
              <p>
                We implement industry-standard security measures to protect your
                personal information from unauthorized access, alteration,
                disclosure, or destruction. This includes secure SSL encryption,
                restricted data access, and regular security assessments.
                However, no method of transmission over the internet is 100%
                secure.
              </p>
            }
          />

          <Section
            title="Cookies"
            content={
              <>
                <p>
                  Our website uses cookies to enhance your browsing experience.
                  Cookies are small text files stored on your device that help
                  us understand how you use our site. You can control cookie
                  preferences through your browser settings. Disabling cookies
                  may affect certain functionalities of our website.
                </p>
              </>
            }
          />

          <Section
            title="Third-Party Links"
            content={
              <p>
                Our website may contain links to third-party websites for your
                convenience. We are not responsible for the privacy practices or
                content of these external sites. We encourage you to review
                their privacy policies before providing any personal
                information.
              </p>
            }
          />

          <Section
            title="Your Rights"
            content={
              <>
                <p>You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of inaccurate or incomplete data</li>
                  <li>
                    Request deletion of your personal data, subject to legal
                    requirements
                  </li>
                  <li>Opt out of marketing communications at any time</li>
                  <li>Withdraw consent where processing is based on consent</li>
                </ul>
              </>
            }
          />

          <Section
            title="Changes to This Policy"
            content={
              <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our practices or legal requirements. We will notify
                you of any material changes by posting the updated policy on
                this page with a revised date.
              </p>
            }
          />

          <Section
            title="Contact Us"
            content={
              <>
                <p>
                  If you have any questions, concerns, or requests regarding
                  this Privacy Policy or how we handle your data, please reach
                  out to us:
                </p>
                <div className=" space-y-3">
                  <p>
                    <strong>Niks Spares</strong>
                    <br />
                    Village Deha Bhupani, Near Harold Public School,
                    <br />
                    Near Police Station, Faridabad, Haryana-121002
                  </p>
                  <p>
                    <strong>Phone:</strong>{" "}
                    <Link
                      href="tel:+919990013518"
                      className="text-primary hover:underline"
                    >
                      9990013518
                    </Link>{" "}
                    /{" "}
                    <Link
                      href="tel:+918351069465"
                      className="text-primary hover:underline"
                    >
                      8351069465
                    </Link>
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    <Link
                      href="mailto:niksspares2023@gmail.com"
                      className="text-primary hover:underline"
                    >
                      niksspares2023@gmail.com
                    </Link>
                  </p>
                </div>
              </>
            }
          />
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  content,
}: {
  title: string;
  content: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-3">
        <span className="w-2 h-2 bg-primary rounded-full shrink-0" />
        {title}
      </h2>
      <div className="text-gray-600 leading-relaxed space-y-3 pl-5">
        {content}
      </div>
    </section>
  );
}

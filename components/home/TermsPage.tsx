import Link from "next/link";
import React from "react";
import { HiDocumentText } from "react-icons/hi2";

export default function TermsPage() {
  return (
    <div className="w-full px-4 py-10">
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <HiDocumentText className="mx-auto text-primary mb-4" size={48} />
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Terms of Service
          </h1>
          <p className="text-gray-500">Last updated: January 2026</p>
          <div className="h-1 w-20 bg-primary mx-auto mt-6 rounded-full" />
        </div>

        <div className="space-y-10">
          <Section
            title="Acceptance of Terms"
            content={
              <>
                <p>
                  By accessing or using the website of{" "}
                  <span className="font-semibold text-gray-900">
                    Niks Spares
                  </span>
                  , you agree to be bound by these Terms of Service. If you do
                  not agree with any part of these terms, you must not use our
                  website or services.
                </p>
                <p>
                  We are a worldwide supplier of new replacement parts for JCB®
                  equipment and engines, operating from Faridabad, Haryana.
                  These terms govern all transactions, communications, and
                  interactions between Niks Spares and its customers.
                </p>
              </>
            }
          />

          <Section
            title="Use of Our Website"
            content={
              <>
                <p>By using our website, you agree to the following:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    You must be at least 18 years of age to make a purchase
                  </li>
                  <li>
                    You agree to provide accurate, current, and complete
                    information
                  </li>
                  <li>
                    You are responsible for maintaining the confidentiality of
                    your account credentials
                  </li>
                  <li>
                    You agree not to use our website for any unlawful or
                    unauthorized purpose
                  </li>
                  <li>
                    You agree not to reproduce, duplicate, or exploit any
                    portion of our website without express permission
                  </li>
                </ul>
              </>
            }
          />

          <Section
            title="Products & Pricing"
            content={
              <>
                <p>
                  All product descriptions, specifications, and pricing are
                  subject to change without prior notice. We make every effort
                  to display accurate information, but we do not guarantee that
                  product descriptions or other content are error-free.
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Prices are listed in Indian Rupees (INR) unless otherwise
                    stated
                  </li>
                  <li>GST and applicable taxes will be added at checkout</li>
                  <li>
                    We reserve the right to modify prices at any time without
                    prior notice
                  </li>
                  <li>
                    In the event of a pricing error, we reserve the right to
                    cancel or refuse the order
                  </li>
                </ul>
              </>
            }
          />

          <Section
            title="Orders & Payment"
            content={
              <>
                <p>
                  When you place an order with us, the following conditions
                  apply:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All orders are subject to acceptance and availability</li>
                  <li>
                    We reserve the right to refuse or cancel any order at our
                    discretion
                  </li>
                  <li>
                    Payment must be received in full before order processing
                  </li>
                  <li>
                    We accept payments via bank transfer, UPI, and other
                    approved payment methods
                  </li>
                  <li>
                    Order confirmation does not constitute acceptance until
                    payment is verified
                  </li>
                </ul>
              </>
            }
          />

          <Section
            title="Shipping & Delivery"
            content={
              <>
                <p>
                  We strive to process and ship all orders in a timely manner.
                  Please note the following regarding shipping and delivery:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Shipping times are estimates and not guaranteed</li>
                  <li>
                    We are not responsible for delays caused by shipping
                    carriers or customs
                  </li>
                  <li>
                    Risk of loss passes to you upon delivery to the shipping
                    carrier
                  </li>
                  <li>
                    International orders may be subject to customs duties and
                    taxes
                  </li>
                  <li>
                    It is your responsibility to provide accurate shipping
                    information
                  </li>
                </ul>
              </>
            }
          />

          <Section
            title="Returns & Refunds"
            content={
              <>
                <p>
                  Our return policy is designed to ensure your satisfaction with
                  every purchase:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Returns are accepted within 7 days of delivery</li>
                  <li>Parts must be unused and in original packaging</li>
                  <li>Custom or special-order parts are non-returnable</li>
                  <li>
                    Refunds will be processed after inspection and approval
                  </li>
                  <li>
                    Shipping charges are non-refundable unless the return is due
                    to our error
                  </li>
                </ul>
              </>
            }
          />

          <Section
            title="Warranty"
            content={
              <p>
                All our JCB replacement parts come with a standard warranty
                against manufacturing defects. The warranty period and terms
                vary by product and will be clearly communicated at the time of
                purchase. The warranty does not cover damage caused by improper
                installation, misuse, normal wear and tear, or unauthorized
                modifications.
              </p>
            }
          />

          <Section
            title="Limitation of Liability"
            content={
              <p>
                Niks Spares shall not be liable for any indirect, incidental,
                special, consequential, or punitive damages arising out of or
                relating to your use of our website or products. Our total
                liability for any claim arising from these terms shall not
                exceed the amount paid by you for the product giving rise to the
                claim.
              </p>
            }
          />

          <Section
            title="Intellectual Property"
            content={
              <p>
                All content on this website, including text, graphics, logos,
                images, and software, is the property of Niks Spares or its
                content suppliers and is protected by applicable intellectual
                property laws. JCB® is a registered trademark of J.C. Bamford
                Excavators Limited. We are an independent supplier of
                replacement parts and are not affiliated with, endorsed by, or
                sponsored by JCB®.
              </p>
            }
          />

          <Section
            title="Termination"
            content={
              <p>
                We reserve the right to terminate or suspend your access to our
                website and services at any time, without prior notice, for any
                violation of these terms or for any other reason at our
                discretion. Upon termination, your right to use our services
                ceases immediately.
              </p>
            }
          />

          <Section
            title="Governing Law"
            content={
              <p>
                These terms shall be governed by and construed in accordance
                with the laws of India. Any disputes arising out of or relating
                to these terms or your use of our website shall be subject to
                the exclusive jurisdiction of the courts in Faridabad, Haryana.
              </p>
            }
          />

          <Section
            title="Contact Us"
            content={
              <>
                <p>
                  If you have any questions about these Terms of Service, please
                  contact us:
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

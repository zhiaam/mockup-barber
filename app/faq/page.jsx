"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do I need to book an appointment?",
    answer:
      "Appointments are recommended to secure your preferred time slot, but walk-ins are also welcome depending on availability.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "You can easily schedule your appointment through our online booking page by selecting your preferred service, barber, and time.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, debit cards, credit cards, and selected digital payment methods for your convenience.",
  },
  {
    question: "Can I choose my barber?",
    answer:
      "Yes. During the booking process, you can select your preferred barber based on availability.",
  },
  {
    question: "What happens if I arrive late?",
    answer:
      "We recommend arriving on time. Late arrivals may result in shortened service time or appointment rescheduling depending on our schedule.",
  },
  {
    question: "Do you offer beard grooming services?",
    answer:
      "Yes. We provide professional beard trimming, shaping, hot towel shaves, and complete grooming packages.",
  },
  {
    question: "Can I cancel or reschedule my appointment?",
    answer:
      "Yes. Appointments can be canceled or rescheduled through your booking confirmation or by contacting us directly.",
  },
  {
    question: "Do you sell grooming products?",
    answer:
      "Yes. We offer a curated selection of premium hair styling and beard care products available in our shop section.",
  },
];

export default function FAQPage() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <main className="bg-primary text-white">
      {/* Hero */}
      <section className="relative overflow-hidden py-32">
        {/* Glow */}
        <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />

        <div className="container relative z-10 mx-auto px-4 text-center">
          <span
            className="
              mb-6
              inline-block
              border
              border-accent/30
              bg-accent/10
              px-4
              py-2
              text-xs
              font-semibold
              uppercase
              tracking-[3px]
              text-accent
            "
          >
            Frequently Asked Questions
          </span>

          <h1
            className="
              mx-auto
              mb-6
              max-w-[900px]
              text-5xl
              font-black
              uppercase
              leading-[1.1]
              text-white
              md:text-6xl
              xl:text-7xl
            "
          >
            Everything You Need
            <span className="block text-accent">
              To Know
            </span>
          </h1>

          <p
            className="
              mx-auto
              max-w-[750px]
              leading-8
              text-gray-400
              md:text-lg
            "
          >
            Find answers to the most common questions about appointments,
            services, grooming products, and your barbershop experience.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="pb-28">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-[900px] space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="
                  overflow-hidden
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  backdrop-blur-sm
                  transition-all
                  duration-300
                "
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    gap-6
                    px-8
                    py-6
                    text-left
                  "
                >
                  <h3
                    className="
                      text-lg
                      font-bold
                      text-white
                      md:text-xl
                    "
                  >
                    {faq.question}
                  </h3>

                  <ChevronDown
                    className={`
                      min-w-[24px]
                      text-accent
                      transition-transform
                      duration-300
                      ${
                        activeIndex === index
                          ? "rotate-180"
                          : ""
                      }
                    `}
                  />
                </button>

                <div
                  className={`
                    grid
                    transition-all
                    duration-300
                    ${
                      activeIndex === index
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }
                  `}
                >
                  <div className="overflow-hidden">
                    <div className="px-8 pb-6 leading-8 text-gray-400">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div
            className="
              mx-auto
              mt-20
              max-w-[850px]
              rounded-3xl
              border
              border-white/10
              bg-white/[0.03]
              p-12
              text-center
              backdrop-blur-md
            "
          >
            <span
              className="
                mb-5
                inline-block
                text-xs
                font-semibold
                uppercase
                tracking-[3px]
                text-accent
              "
            >
              Still Have Questions?
            </span>

            <h2
              className="
                mb-6
                text-4xl
                font-black
                uppercase
                leading-[1.2]
                text-white
              "
            >
              We’re Ready
              <span className="block text-accent">
                To Help You
              </span>
            </h2>

            <p className="mx-auto mb-10 max-w-[650px] leading-8 text-gray-400">
              Contact our team for additional information regarding appointments,
              services, or grooming recommendations.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-5">
              <Link
                href="/appointment"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-md
                  bg-accent
                  px-8
                  py-4
                  text-sm
                  font-bold
                  uppercase
                  tracking-[2px]
                  text-primary
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                  hover:shadow-[0_0_35px_rgba(193,154,107,0.35)]
                "
              >
                Book Appointment
              </Link>

              <Link
                href="/contact"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-md
                  border
                  border-white/10
                  bg-white/[0.03]
                  px-8
                  py-4
                  text-sm
                  font-semibold
                  uppercase
                  tracking-[2px]
                  text-white
                  transition-all
                  duration-300
                  hover:border-accent
                  hover:bg-accent
                  hover:text-primary
                "
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
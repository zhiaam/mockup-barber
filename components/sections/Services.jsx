"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getLocalServices, getServices, defaultServices } from "@/lib/dataSync";

const Services = () => {
  const [servicesList, setServicesList] = useState(defaultServices);

  useEffect(() => {
    // 1. Instant local load (0ms latency, guaranteed to show immediately)
    const local = getLocalServices();
    if (local && local.length > 0) {
      setServicesList(local);
    }

    // 2. Background check for updates
    async function syncServices() {
      try {
        const { services: data } = await getServices();
        if (data && data.length > 0) {
          setServicesList(data);
        }
      } catch (err) {
        console.warn("Using local services for homepage:", err);
      }
    }

    syncServices();
  }, []);

  return (
    <section className="section-padding bg-primary">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-[700px] text-center">
          <span
            className="
              mb-5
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
            Our Services
          </span>

          <h2
            className="
              mb-6
              text-4xl
              font-black
              uppercase
              leading-[1.2]
              text-white
              md:text-5xl
            "
          >
            Premium Barber
            <span className="text-accent"> Services</span>
          </h2>

          <p className="leading-8 text-gray-400">
            Discover professional grooming services designed to keep your style
            sharp, clean, and confident every day.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {servicesList.map((service, index) => {
            const formattedPrice =
              typeof service.price === "number"
                ? `$${service.price.toFixed(0)}`
                : service.price?.toString().startsWith("$")
                ? service.price
                : `$${service.price}`;

            return (
              <div
                key={service.id || index}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  p-8
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-accent/40
                  hover:bg-white/[0.05]
                "
              >
                {/* Number */}
                <span
                  className="
                    absolute
                    right-6
                    top-6
                    text-5xl
                    font-black
                    text-white/5
                    transition-all
                    duration-300
                    group-hover:text-accent/10
                  "
                >
                  {index + 1 < 10 ? `0${index + 1}` : index + 1}
                </span>

                {/* Price */}
                <div className="mb-6">
                  <span
                    className="
                      text-sm
                      font-semibold
                      uppercase
                      tracking-[2px]
                      text-accent
                    "
                  >
                    Starting From
                  </span>

                  <h3 className="mt-2 text-3xl font-black text-white">
                    {formattedPrice}
                  </h3>
                </div>

                {/* Title */}
                <h4 className="mb-4 text-2xl font-bold text-white">
                  {service.name || service.title}
                </h4>

                {/* Description */}
                <p className="mb-8 leading-8 text-gray-400">
                  {service.description}
                </p>

                {/* CTA */}
                <Link
                  href="/appointment"
                  className="
                    inline-flex
                    items-center
                    text-sm
                    font-semibold
                    uppercase
                    tracking-[2px]
                    text-accent
                    transition-all
                    duration-300
                    hover:translate-x-1
                  "
                >
                  Book Now →
                </Link>

                {/* Hover Accent Line */}
                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    h-[2px]
                    w-0
                    bg-accent
                    transition-all
                    duration-500
                    group-hover:w-full
                  "
                />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/products"
            className="
              inline-flex
              items-center
              justify-center
              rounded-md
              border
              border-accent
              px-8
              py-4
              text-sm
              font-semibold
              uppercase
              tracking-[2px]
              text-accent
              transition-all
              duration-300
              hover:bg-accent
              hover:text-primary
            "
          >
            See What Else We Offer
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;

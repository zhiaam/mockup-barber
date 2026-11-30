"use client";

import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative h-[calc(100vh-80px)] min-h-[700px] overflow-hidden bg-primary">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/barber-hero.png')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Accent Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />

      {/* Content */}
      <div className="container mx-auto relative z-10 h-full">
        <div className="flex h-full items-center">
          <div className="max-w-[700px]">
            {/* Tagline */}
            <span
              className="
                inline-block
                mb-6
                border
                border-accent/40
                bg-accent/10
                px-5
                py-2
                text-xs
                font-semibold
                uppercase
                tracking-[3px]
                text-accent
                backdrop-blur-sm
              "
            >
              Premium Barbershop Experience
            </span>

            {/* Heading */}
            <h1
              className="
                mb-6
                max-w-[650px]
                text-5xl
                font-black
                uppercase
                leading-[1.1]
                text-white
                md:text-6xl
                xl:text-7xl
              "
            >
              Modern Cuts.
              <br />
              Timeless Style.
            </h1>

            {/* Description */}
            <p
              className="
                mb-10
                max-w-[600px]
                text-base
                leading-8
                text-gray-300
                md:text-lg
              "
            >
              Experience precision grooming, modern hairstyles, and premium
              barber services designed to keep you looking sharp every day.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-5">
              {/* Primary Button */}
              <Link
                href="/appointment"
                className="
                  group
                  inline-flex
                  items-center
                  justify-center
                  rounded-md
                  bg-accent
                  px-8
                  py-4
                  text-sm
                  font-semibold
                  uppercase
                  tracking-[2px]
                  text-primary
                  transition-all
                  duration-300
                  hover:scale-[1.03]
                  hover:shadow-[0_0_30px_rgba(193,154,107,0.35)]
                "
              >
                Book Appointment
              </Link>

              {/* Secondary Button */}
              <Link
                href="#services"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-md
                  border
                  border-white/20
                  bg-white/5
                  px-8
                  py-4
                  text-sm
                  font-semibold
                  uppercase
                  tracking-[2px]
                  text-white
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:border-accent
                  hover:bg-accent
                  hover:text-primary
                "
              >
                Explore Services
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 flex flex-wrap gap-10">
              <div>
                <h3 className="text-3xl font-black text-accent">10+</h3>
                <p className="mt-2 text-sm uppercase tracking-[2px] text-gray-400">
                  Years Experience
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-accent">5K+</h3>
                <p className="mt-2 text-sm uppercase tracking-[2px] text-gray-400">
                  Happy Clients
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-accent">100%</h3>
                <p className="mt-2 text-sm uppercase tracking-[2px] text-gray-400">
                  Premium Service
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 h-32 w-full bg-gradient-to-t from-primary to-transparent" />
    </section>
  );
};

export default Hero;
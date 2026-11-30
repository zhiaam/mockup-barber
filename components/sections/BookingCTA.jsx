"use client";

import Link from "next/link";

const BookingCTA = () => {
  return (
    <section className="relative overflow-hidden bg-primary py-24">
      {/* Background Accent Glow */}
      <div className="absolute -left-32 top-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[120px]" />
      <div className="absolute -right-32 bottom-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[120px]" />

      {/* Background Pattern */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.03]
          [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          [background-size:60px_60px]
        "
      />

      <div className="container relative z-10 mx-auto">
        <div
          className="
            relative
            overflow-hidden
            rounded-[32px]
            border
            border-white/10
            bg-white/[0.03]
            px-8
            py-16
            backdrop-blur-md
            shadow-[0_0_80px_rgba(0,0,0,0.35)]
            lg:px-16
          "
        >
          {/* Accent Top Line */}
          <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-transparent via-accent to-transparent" />

          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* Left Content */}
            <div>
              {/* Badge */}
              <span
                className="
                  mb-6
                  inline-flex
                  items-center
                  rounded-md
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
                Premium Grooming Experience
              </span>

              {/* Heading */}
              <h2
                className="
                  mb-6
                  max-w-[650px]
                  text-4xl
                  font-black
                  uppercase
                  leading-[1.1]
                  text-white
                  md:text-5xl
                  xl:text-6xl
                "
              >
                Ready For Your
                <span className="block text-accent">
                  Next Fresh Cut?
                </span>
              </h2>

              {/* Description */}
              <p
                className="
                  max-w-[580px]
                  text-base
                  leading-8
                  text-gray-400
                  md:text-lg
                "
              >
                Book your appointment today and enjoy professional barber
                services, precision cuts, clean fades, and premium grooming
                tailored to your personal style.
              </p>

              {/* Features */}
              <div className="mt-10 flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-accent" />

                  <span className="text-sm uppercase tracking-[2px] text-gray-300">
                    Professional Barbers
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-accent" />

                  <span className="text-sm uppercase tracking-[2px] text-gray-300">
                    Premium Products
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-accent" />

                  <span className="text-sm uppercase tracking-[2px] text-gray-300">
                    Modern Equipment
                  </span>
                </div>
              </div>
            </div>

            {/* Right CTA Card */}
            <div
              className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-black/30
                p-10
                backdrop-blur-xl
              "
            >
              {/* Glow */}
              <div className="absolute -top-20 right-0 h-40 w-40 rounded-full bg-accent/20 blur-[90px]" />

              {/* Card Content */}
              <div className="relative z-10">
                <h3
                  className="
                    mb-4
                    text-3xl
                    font-black
                    uppercase
                    text-white
                  "
                >
                  Book Your
                  <span className="text-accent"> Appointment</span>
                </h3>

                <p className="mb-10 leading-8 text-gray-400">
                  Secure your schedule with our experienced barbers and enjoy a
                  premium grooming session in a modern and comfortable
                  atmosphere.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col gap-5">
                  {/* Main CTA */}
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
                      py-5
                      text-sm
                      font-bold
                      uppercase
                      tracking-[2px]
                      text-primary
                      transition-all
                      duration-300
                      hover:scale-[1.02]
                      hover:shadow-[0_0_40px_rgba(193,154,107,0.4)]
                    "
                  >
                    Book Appointment
                  </Link>

                  {/* Secondary CTA */}
                  <Link
                    href="#services"
                    className="
                      inline-flex
                      items-center
                      justify-center
                      rounded-md
                      border
                      border-white/10
                      bg-white/[0.03]
                      px-8
                      py-5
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
                    Explore Services
                  </Link>
                </div>

                {/* Bottom Stats */}
                <div className="mt-10 border-t border-white/10 pt-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-2xl font-black text-accent">
                        5K+
                      </h4>

                      <p className="mt-1 text-xs uppercase tracking-[2px] text-gray-500">
                        Satisfied Clients
                      </p>
                    </div>

                    <div>
                      <h4 className="text-2xl font-black text-accent">
                        10+
                      </h4>

                      <p className="mt-1 text-xs uppercase tracking-[2px] text-gray-500">
                        Years Experience
                      </p>
                    </div>

                    <div>
                      <h4 className="text-2xl font-black text-accent">
                        100%
                      </h4>

                      <p className="mt-1 text-xs uppercase tracking-[2px] text-gray-500">
                        Premium Service
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingCTA;
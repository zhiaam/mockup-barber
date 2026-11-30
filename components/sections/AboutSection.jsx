"use client";

import Link from "next/link";

const AboutSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Image Section */}
          <div className="relative">
            {/* Main Image */}
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/assets/about.png"
                alt="Professional Barber"
                className="h-[650px] w-full object-cover"
              />
            </div>

            {/* Floating Card */}
            <div
              className="
                absolute
                bottom-8
                right-8
                rounded-xl
                border
                border-white/10
                bg-primary/90
                px-8
                py-6
                backdrop-blur-md
                shadow-2xl
              "
            >
              <h3 className="text-4xl font-black text-accent">10+</h3>
              <p className="mt-2 text-sm uppercase tracking-[2px] text-gray-300">
                Years of Experience
              </p>
            </div>
          </div>

          {/* Content Section */}
          <div>
            {/* Subtitle */}
            <span
              className="
                inline-block
                mb-5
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
              About Our Barbershop
            </span>

            {/* Heading */}
            <h2
              className="
                mb-6
                max-w-[550px]
                text-4xl
                font-black
                uppercase
                leading-[1.2]
                text-primary
                md:text-5xl
              "
            >
              Precision Cuts &
              <span className="text-accent"> Premium Grooming</span>
            </h2>

            {/* Description */}
            <p className="mb-6 leading-8 text-secondary">
              We combine modern barber techniques with timeless craftsmanship to
              deliver sharp cuts, clean fades, and premium grooming experiences
              tailored for every client.
            </p>

            <p className="mb-10 leading-8 text-secondary">
              Our barbershop is designed to provide more than just a haircut —
              it’s a place where style, comfort, and confidence come together in
              a refined and professional atmosphere.
            </p>

            {/* Features */}
            <div className="mb-10 grid gap-5 sm:grid-cols-2">
              <div
                className="
                  rounded-xl
                  border
                  border-border
                  bg-surface
                  p-5
                  shadow-custom
                  transition-all
                  duration-300
                  hover:-translate-y-1
                "
              >
                <h4 className="mb-2 text-lg font-bold text-primary">
                  Professional Barbers
                </h4>

                <p className="text-sm leading-7 text-secondary">
                  Skilled and experienced barbers focused on precision and style.
                </p>
              </div>

              <div
                className="
                  rounded-xl
                  border
                  border-border
                  bg-surface
                  p-5
                  shadow-custom
                  transition-all
                  duration-300
                  hover:-translate-y-1
                "
              >
                <h4 className="mb-2 text-lg font-bold text-primary">
                  Premium Products
                </h4>

                <p className="text-sm leading-7 text-secondary">
                  High-quality grooming products for healthy hair and beard care.
                </p>
              </div>

              <div
                className="
                  rounded-xl
                  border
                  border-border
                  bg-surface
                  p-5
                  shadow-custom
                  transition-all
                  duration-300
                  hover:-translate-y-1
                "
              >
                <h4 className="mb-2 text-lg font-bold text-primary">
                  Modern Equipment
                </h4>

                <p className="text-sm leading-7 text-secondary">
                  Clean, professional tools and equipment for maximum comfort.
                </p>
              </div>

              <div
                className="
                  rounded-xl
                  border
                  border-border
                  bg-surface
                  p-5
                  shadow-custom
                  transition-all
                  duration-300
                  hover:-translate-y-1
                "
              >
                <h4 className="mb-2 text-lg font-bold text-primary">
                  Comfortable Atmosphere
                </h4>

                <p className="text-sm leading-7 text-secondary">
                  Relax in a stylish and welcoming environment during every visit.
                </p>
              </div>
            </div>

            {/* CTA */}
            <Link
              href="/about"
              className="
                inline-flex
                items-center
                justify-center
                rounded-md
                bg-primary
                px-8
                py-4
                text-sm
                font-semibold
                uppercase
                tracking-[2px]
                text-white
                transition-all
                duration-300
                hover:bg-accent
                hover:text-primary
              "
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
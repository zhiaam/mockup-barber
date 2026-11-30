import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About | Barbershop",
  description: "Learn more about our barbershop, story, and grooming philosophy.",
};

const stats = [
  {
    value: "10+",
    label: "Years Experience",
  },
  {
    value: "5K+",
    label: "Satisfied Clients",
  },
  {
    value: "15+",
    label: "Professional Services",
  },
  {
    value: "100%",
    label: "Premium Products",
  },
];

const values = [
  {
    title: "Precision",
    description:
      "Every cut and grooming service is performed with attention to detail and professional craftsmanship.",
  },
  {
    title: "Consistency",
    description:
      "We maintain high-quality service standards to ensure every client leaves looking sharp and confident.",
  },
  {
    title: "Comfort",
    description:
      "Our space is designed to create a relaxing and premium grooming atmosphere for every visit.",
  },
  {
    title: "Style",
    description:
      "We combine timeless barber techniques with modern trends to deliver styles that suit every personality.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-background text-primary">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary py-32">
        {/* Background Glow */}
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
            About Us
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
            More Than A Haircut.
            <span className="block text-accent">
              A Premium Grooming Experience.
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
            We deliver modern barber services with precision, professionalism,
            and attention to detail — creating styles that elevate confidence
            and personal identity.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Image */}
            <div className="relative overflow-hidden rounded-3xl">
              <Image
                src="/assets/about.png"
                alt="Barbershop Story"
                width={700}
                height={800}
                className="h-[650px] w-full object-cover"
              />

              {/* Floating Badge */}
              <div
                className="
                  absolute
                  bottom-8
                  left-8
                  rounded-2xl
                  border
                  border-white/10
                  bg-primary/90
                  px-8
                  py-6
                  backdrop-blur-md
                "
              >
                <h3 className="text-4xl font-black text-accent">10+</h3>

                <p className="mt-2 text-sm uppercase tracking-[2px] text-gray-300">
                  Years Experience
                </p>
              </div>
            </div>

            {/* Content */}
            <div>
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
                Our Story
              </span>

              <h2
                className="
                  mb-8
                  text-4xl
                  font-black
                  uppercase
                  leading-[1.2]
                  text-primary
                  md:text-5xl
                "
              >
                Built On Passion,
                <span className="block text-accent">
                  Precision & Style
                </span>
              </h2>

              <p className="mb-6 leading-8 text-secondary">
                Founded with a passion for modern men’s grooming, our
                barbershop began as a small studio focused on delivering clean
                cuts, sharp fades, and exceptional client experiences.
              </p>

              <p className="mb-6 leading-8 text-secondary">
                Over the years, we have grown into a trusted destination for
                clients seeking professional barber services in a stylish,
                welcoming, and comfortable environment.
              </p>

              <p className="mb-10 leading-8 text-secondary">
                Today, we continue to combine classic barber craftsmanship with
                contemporary trends to create premium grooming experiences for
                every client who walks through our doors.
              </p>

              <Link
                href="/appointment"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-md
                  bg-primary
                  px-8
                  py-4
                  text-sm
                  font-bold
                  uppercase
                  tracking-[2px]
                  text-white
                  transition-all
                  duration-300
                  hover:bg-accent
                  hover:text-primary
                "
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="pb-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item, index) => (
              <div
                key={index}
                className="
                  rounded-2xl
                  border
                  border-border
                  bg-surface
                  p-10
                  text-center
                  shadow-custom
                "
              >
                <h3 className="mb-3 text-5xl font-black text-accent">
                  {item.value}
                </h3>

                <p className="text-sm uppercase tracking-[2px] text-secondary">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-16 max-w-[750px] text-center">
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
              Why Choose Us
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
              Professional Grooming
              <span className="block text-accent">
                With Modern Standards
              </span>
            </h2>

            <p className="leading-8 text-gray-400">
              We focus on delivering premium grooming experiences through
              professionalism, consistency, and attention to detail.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {values.map((item, index) => (
              <div
                key={index}
                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  p-8
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-accent/30
                "
              >
                <h3 className="mb-4 text-2xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="leading-8 text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
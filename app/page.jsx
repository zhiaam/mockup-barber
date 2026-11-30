import Hero from "@/components/sections/Hero";
import AboutSection from "@/components/sections/AboutSection";
import Services from "@/components/sections/Services";
import Gallery from "@/components/sections/Gallery";
import BookingCTA from "@/components/sections/BookingCTA";

export default function Home() {
  return (
    <main className="bg-background text-primary overflow-hidden">
      {/* Spacer for fixed header */}
      <div className="h-[80px]" />

      {/* Hero Section */}
      <section id="home">
        <Hero />
      </section>

      {/* About Preview */}
      <section id="about">
        <AboutSection />
      </section>

      {/* Services Preview */}
      <section id="services">
        <Services />
      </section>

      {/* Gallery Preview */}
      <section id="gallery">
        <Gallery />
      </section>

      {/* Booking CTA */}
      <section id="booking">
        <BookingCTA />
      </section>
    </main>
  );
}
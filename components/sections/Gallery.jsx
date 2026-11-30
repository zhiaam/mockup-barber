"use client";

import Image from "next/image";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

const images = [
  "/assets/gallery1.png",
  "/assets/gallery2.png",
  "/assets/gallery3.png",
  "/assets/gallery4.png",
  "/assets/gallery5.png",
  "/assets/gallery6.png",
];

const Gallery = () => {
  return (
    <section className="section-padding bg-background">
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
            Our Gallery
          </span>

          <h2
            className="
              mb-6
              text-4xl
              font-black
              uppercase
              leading-[1.2]
              text-primary
              md:text-5xl
            "
          >
            Inside Our
            <span className="text-accent"> Barbershop</span>
          </h2>

          <p className="leading-8 text-secondary">
            Explore our professional workspace, modern grooming atmosphere, and
            the premium barber experience enjoyed by our clients every day.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((src, index) => (
            <Zoom key={index}>
              <div
                className="
                  group
                  relative
                  h-[280px]
                  overflow-hidden
                  rounded-2xl
                  shadow-custom
                  cursor-zoom-in
                "
              >
                <Image
                  src={src}
                  alt={`Barbershop Gallery ${index + 1}`}
                  fill
                  className="
                    object-cover
                    transition-all
                    duration-500
                    group-hover:scale-110
                  "
                />

                {/* Overlay */}
                <div
                  className="
                    absolute
                    inset-0
                    bg-black/20
                    transition-all
                    duration-300
                    group-hover:bg-black/40
                  "
                />

                {/* Accent Border */}
                <div
                  className="
                    absolute
                    inset-4
                    border
                    border-accent/0
                    transition-all
                    duration-300
                    group-hover:border-accent/60
                  "
                />
              </div>
            </Zoom>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
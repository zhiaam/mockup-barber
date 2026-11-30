"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

const Footer = () => {
  const pathname = usePathname();

  if (pathname && pathname.startsWith("/dashboard")) {
    return null;
  }
  return (
    <footer className="relative overflow-hidden bg-primary text-white">
      {/* Top Accent Line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-accent to-transparent" />

      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="grid gap-14 md:grid-cols-2 xl:grid-cols-4">
          {/* Brand */}
          <div>
            <h3
              className="
                mb-6
                text-3xl
                font-black
                uppercase
                tracking-[3px]
                text-white
              "
            >
              BARBER<span className="text-accent">SHOP</span>
            </h3>

            <p className="mb-8 leading-8 text-gray-400">
              Premium barbershop delivering modern cuts, clean fades, and
              professional grooming experiences in a stylish and comfortable
              atmosphere.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-4">
              {[
                {
                  icon: <FaFacebookF />,
                  url: "https://facebook.com",
                },
                {
                  icon: <FaInstagram />,
                  url: "https://instagram.com",
                },
                {
                  icon: <FaXTwitter />,
                  url: "https://x.com",
                },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-md
                    border
                    border-white/10
                    bg-white/[0.03]
                    text-gray-300
                    transition-all
                    duration-300
                    hover:border-accent
                    hover:bg-accent
                    hover:text-primary
                  "
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="
                mb-6
                text-lg
                font-bold
                uppercase
                tracking-[2px]
                text-white
              "
            >
              Quick Links
            </h4>

            <ul className="space-y-4">
              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
                { name: "FAQ", href: "/faq" },
                { name: "Products", href: "/products" },
                { name: "Appointment", href: "/appointment" },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="
                      text-gray-400
                      transition-all
                      duration-300
                      hover:pl-2
                      hover:text-accent
                    "
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4
              className="
                mb-6
                text-lg
                font-bold
                uppercase
                tracking-[2px]
                text-white
              "
            >
              Contact Info
            </h4>

            <ul className="space-y-5 text-gray-400">
              <li>
                <span className="mb-1 block text-sm uppercase tracking-[2px] text-accent">
                  Address
                </span>

                Jl. 123, Jakarta, Indonesia
              </li>

              <li>
                <span className="mb-1 block text-sm uppercase tracking-[2px] text-accent">
                  Phone
                </span>

                +1 (123) 456-7890
              </li>

              <li>
                <span className="mb-1 block text-sm uppercase tracking-[2px] text-accent">
                  Email
                </span>

                bennygroup@gmail.com
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4
              className="
                mb-6
                text-lg
                font-bold
                uppercase
                tracking-[2px]
                text-white
              "
            >
              Newsletter
            </h4>

            <p className="mb-6 leading-7 text-gray-400">
              Subscribe to receive updates, grooming tips, and exclusive offers
              from our barbershop.
            </p>

            <form className="space-y-4">
              <input
                type="email"
                placeholder="Your email address"
                className="
                  w-full
                  rounded-md
                  border
                  border-white/10
                  bg-white/[0.03]
                  px-5
                  py-4
                  text-white
                  placeholder:text-gray-500
                  focus:border-accent
                  focus:outline-none
                "
              />

              <button
                type="submit"
                className="
                  inline-flex
                  w-full
                  items-center
                  justify-center
                  rounded-md
                  bg-accent
                  px-6
                  py-4
                  text-sm
                  font-bold
                  uppercase
                  tracking-[2px]
                  text-primary
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                  hover:shadow-[0_0_30px_rgba(193,154,107,0.35)]
                "
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="
            mt-16
            border-t
            border-white/10
            pt-8
            text-center
            text-sm
            text-gray-500
          "
        >
          © {new Date().getFullYear()} Barbershop. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
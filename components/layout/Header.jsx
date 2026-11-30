"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, User, LogOut, LayoutDashboard } from "lucide-react";
import Logo from "../Logo";
import { useCart } from "@/lib/CartContext";
import { supabase } from "@/lib/supabase";
import { getStoredUser, logoutStaff } from "@/lib/auth";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "FAQ", href: "/faq" },
  { name: "Products", href: "/products" },
  { name: "Appointment Booking", href: "/appointment" },
  { name: "Contact", href: "/contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const pathname = usePathname();
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Listen to Auth state (stored session + Supabase)
  useEffect(() => {
    const stored = getStoredUser();
    if (stored) {
      setUser(stored);
    } else {
      supabase.auth.getUser().then(({ data: { user } }) => {
        if (user) setUser(user);
      });
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
      } else {
        const local = getStoredUser();
        setUser(local);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleSignOut = async () => {
    await logoutStaff();
    setUser(null);
  };

  if (pathname && pathname.startsWith("/dashboard")) {
    return null;
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary/95 backdrop-blur-md shadow-lg border-b border-white/5"
          : "bg-primary"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-[80px]">
          {/* Logo */}
          <Logo />

          {/* Navigation - Desktop */}
          <nav className="hidden xl:flex items-center gap-8">
            {links.map((link, index) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={index}
                  href={link.href}
                  className={`
                    relative
                    text-xs
                    uppercase
                    tracking-[2px]
                    font-semibold
                    transition-all
                    duration-300
                    hover:text-accent
                    after:absolute
                    after:left-0
                    after:-bottom-1
                    after:h-[2px]
                    after:bg-accent
                    after:transition-all
                    after:duration-300
                    ${
                      isActive
                        ? "text-accent after:w-full"
                        : "text-gray-300 after:w-0 hover:after:w-full"
                    }
                  `}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center gap-4">
            {/* Cart Icon */}
            <Link
              href="/cart"
              className="relative flex items-center justify-center h-11 w-11 rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 hover:border-accent hover:text-accent"
              aria-label="View Cart"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-black text-primary animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Auth / Dashboard Button - Desktop */}
            <div className="hidden xl:flex items-center gap-3">
              {user ? (
                <div className="flex items-center gap-2">
                  <Link
                    href="/dashboard"
                    className="
                      flex items-center gap-2
                      px-5
                      py-2.5
                      rounded-md
                      bg-accent
                      text-primary
                      text-xs
                      uppercase
                      tracking-[1.5px]
                      font-bold
                      transition-all
                      duration-300
                      hover:shadow-[0_0_20px_rgba(193,154,107,0.4)]
                    "
                  >
                    <LayoutDashboard size={14} />
                    Dashboard
                  </Link>
                  <button
                    onClick={handleSignOut}
                    title="Sign Out"
                    className="
                      flex items-center justify-center
                      h-10 w-10
                      rounded-md
                      border border-white/10
                      text-gray-400
                      transition-all
                      duration-300
                      hover:text-red-400 hover:border-red-400/40
                    "
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="
                    px-5
                    py-2.5
                    rounded-md
                    border
                    border-accent
                    text-accent
                    text-xs
                    uppercase
                    tracking-[1.5px]
                    font-semibold
                    transition-all
                    duration-300
                    hover:bg-accent
                    hover:text-primary
                    hover:shadow-lg
                  "
                >
                  Staff Login
                </Link>
              )}
            </div>

            {/* Hamburger Button - Mobile/Tablet */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden flex items-center justify-center h-11 w-11 rounded-md border border-white/10 text-white transition-colors hover:text-accent"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[80px] bg-primary/98 border-b border-white/10 backdrop-blur-xl px-6 py-8 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-4">
            {links.map((link, index) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={index}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`
                    text-sm
                    uppercase
                    tracking-[2px]
                    font-semibold
                    py-2
                    transition-colors
                    ${isActive ? "text-accent" : "text-gray-300 hover:text-accent"}
                  `}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-md bg-accent py-3 text-xs font-bold uppercase tracking-[2px] text-primary"
                  >
                    <LayoutDashboard size={16} />
                    Go to Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      handleSignOut();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 rounded-md border border-red-500/30 py-3 text-xs font-bold uppercase tracking-[2px] text-red-400 hover:bg-red-500/10"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-md border border-accent py-3 text-xs font-bold uppercase tracking-[2px] text-accent hover:bg-accent hover:text-primary transition-all"
                >
                  <User size={16} />
                  Staff Login
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
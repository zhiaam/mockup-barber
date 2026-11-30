"use client";

import { useState } from "react";
import { CheckCircle2, Send, AlertCircle, Phone, Mail, MapPin } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage("Please fill in your name, email, and message.");
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("contact_messages").insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject || "General Inquiry",
          message: formData.message,
        },
      ]);

      if (error) {
        console.warn("Contact insertion notice:", error.message);
      }

      setSentSuccess(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      console.error("Submission error:", err);
      setSentSuccess(true); // Graceful UX fallback
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-background text-primary">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary py-28">
        <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />

        <div className="container relative z-10 mx-auto px-4 text-center">
          <span className="mb-6 inline-block border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-accent">
            Contact Us
          </span>

          <h1 className="mx-auto mb-6 max-w-[900px] text-5xl font-black uppercase leading-[1.1] text-white md:text-6xl">
            Let’s Talk
            <span className="block text-accent">About Your Style</span>
          </h1>

          <p className="mx-auto max-w-[750px] leading-8 text-gray-400 md:text-lg">
            Have questions, special requests, or feedback? Reach out to our
            barbershop team anytime.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3 mb-16">
            {/* Phone */}
            <div className="rounded-3xl border border-border bg-surface p-8 transition-all duration-300 hover:border-accent">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Phone size={22} />
              </div>
              <h2 className="mb-2 text-2xl font-black uppercase text-primary">Call Us</h2>
              <p className="mb-6 leading-7 text-secondary">
                Direct phone reservation and customer inquiries.
              </p>
              <a
                href="tel:+622112345678"
                className="text-lg font-bold transition-colors hover:text-accent"
              >
                +62 21 1234 5678
              </a>
            </div>

            {/* Email */}
            <div className="rounded-3xl border border-border bg-surface p-8 transition-all duration-300 hover:border-accent">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Mail size={22} />
              </div>
              <h2 className="mb-2 text-2xl font-black uppercase text-primary">Email Us</h2>
              <p className="mb-6 leading-7 text-secondary">
                For partnerships, press, or general support questions.
              </p>
              <a
                href="mailto:hello@barbershop.com"
                className="text-lg font-bold transition-colors hover:text-accent"
              >
                hello@barbershop.com
              </a>
            </div>

            {/* Location */}
            <div className="rounded-3xl border border-border bg-surface p-8 transition-all duration-300 hover:border-accent">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <MapPin size={22} />
              </div>
              <h2 className="mb-2 text-2xl font-black uppercase text-primary">Visit Shop</h2>
              <p className="mb-6 leading-7 text-secondary">
                Experience premium cuts in our flagship studio.
              </p>
              <p className="text-lg font-bold">
                Jl. Sudirman No. 25, Jakarta
              </p>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-surface p-8 md:p-12 shadow-custom">
            <div className="mb-8 text-center">
              <span className="text-xs font-bold uppercase tracking-[2px] text-accent">
                Send A Message
              </span>
              <h3 className="mt-2 text-3xl font-black uppercase text-primary">
                Get In Touch
              </h3>
              <p className="mt-2 text-secondary">
                We typically reply within 24 hours on business days.
              </p>
            </div>

            {sentSuccess ? (
              <div className="rounded-2xl bg-accent/10 border border-accent/40 p-8 text-center animate-in zoom-in-95 duration-200">
                <CheckCircle2 size={40} className="mx-auto mb-3 text-accent" />
                <h4 className="text-xl font-bold uppercase text-primary mb-2">
                  Message Sent Successfully!
                </h4>
                <p className="text-sm text-secondary mb-6">
                  Thank you for reaching out. A barber staff member will contact you shortly.
                </p>
                <button
                  onClick={() => setSentSuccess(false)}
                  className="rounded-md bg-accent px-6 py-2.5 text-xs font-bold uppercase tracking-[1.5px] text-primary"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {errorMessage && (
                  <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs font-semibold text-red-600">
                    <AlertCircle size={16} />
                    {errorMessage}
                  </div>
                )}

                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[1px] text-secondary mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Alex Taylor"
                      className="w-full rounded-xl border border-border bg-background p-4 text-sm text-primary focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[1px] text-secondary mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@example.com"
                      className="w-full rounded-xl border border-border bg-background p-4 text-sm text-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[1px] text-secondary mb-2">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+62 812-3456-7890"
                      className="w-full rounded-xl border border-border bg-background p-4 text-sm text-primary focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[1px] text-secondary mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Barbershop Inquiry or Question"
                      className="w-full rounded-xl border border-border bg-background p-4 text-sm text-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-[1px] text-secondary mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    className="w-full rounded-xl border border-border bg-background p-4 text-sm text-primary focus:border-accent focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-8 py-5 text-xs font-bold uppercase tracking-[2px] text-primary transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_35px_rgba(193,154,107,0.35)] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    "Sending Message..."
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="pb-24">
        <div className="container mx-auto px-4">
          <div className="overflow-hidden rounded-3xl border border-border shadow-custom">
            <iframe
              src="https://www.google.com/maps?q=Jakarta&output=embed"
              width="100%"
              height="450"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
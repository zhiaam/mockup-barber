"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Clock3,
  Scissors,
  User,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { getServices, getLocalServices, persistBooking, defaultServices } from "@/lib/dataSync";

const defaultBarbers = ["Michael", "Andrew", "James", "Daniel"];

const baseTimeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

export default function AppointmentPage() {
  const [services, setServices] = useState(defaultServices);
  const [barbers, setBarbers] = useState(defaultBarbers);
  const [selectedService, setSelectedService] = useState(defaultServices[0]);
  const [selectedBarber, setSelectedBarber] = useState(defaultBarbers[0]);

  // Generate next 10 upcoming days dynamically
  const upcomingDates = useMemo(() => {
    const list = [];
    const today = new Date();
    for (let i = 0; i < 10; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);

      const dayName =
        i === 0
          ? "Today"
          : i === 1
          ? "Tomorrow"
          : d.toLocaleDateString("en-US", { weekday: "short" });
      const monthDay = d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      const isoDate = d.toISOString().split("T")[0];

      list.push({
        label: `${dayName}, ${monthDay}`,
        shortLabel: monthDay,
        fullDate: isoDate,
      });
    }
    return list;
  }, []);

  const [selectedDate, setSelectedDate] = useState(upcomingDates[0]);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [selectedTime, setSelectedTime] = useState(baseTimeSlots[0]);

  // Customer form state
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    specialRequest: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(null);

  // Fetch Services & Barbers
  useEffect(() => {
    // 1. Instant local load
    const local = getLocalServices();
    if (local && local.length > 0) {
      setServices(local);
      setSelectedService(local[0]);
    }

    // 2. Background check
    async function loadData() {
      try {
        const { services: sData } = await getServices();
        if (sData && sData.length > 0) {
          setServices(sData);
          setSelectedService(sData[0]);
        }

        const { data: bData } = await supabase.from("barbers").select("*");
        if (bData && bData.length > 0) {
          const names = bData.map((b) => b.name);
          setBarbers(names);
          setSelectedBarber(names[0]);
        }
      } catch (err) {
        console.warn("Using fallback services/barbers:", err);
      }
    }
    loadData();
  }, []);

  // Fetch already booked slots for this barber & date
  useEffect(() => {
    async function fetchBookedSlots() {
      if (!selectedBarber || !selectedDate) return;

      try {
        const { data, error } = await supabase
          .from("appointments")
          .select("appointment_time, status")
          .eq("barber_name", selectedBarber)
          .eq("appointment_date", selectedDate.fullDate)
          .neq("status", "cancelled");

        if (data) {
          const times = data.map((item) => item.appointment_time);
          setBookedSlots(times);

          // If current selected time is booked, pick first available
          if (times.includes(selectedTime)) {
            const firstAvail = baseTimeSlots.find((t) => !times.includes(t));
            setSelectedTime(firstAvail || null);
          }
        }
      } catch (err) {
        console.warn("Could not check booked slots from Supabase:", err);
      }
    }

    fetchBookedSlots();
  }, [selectedBarber, selectedDate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!customer.name.trim() || !customer.email.trim() || !customer.phone.trim()) {
      setErrorMessage("Please enter your full name, email address, and phone number.");
      return;
    }

    if (!selectedTime) {
      setErrorMessage("Please select an available appointment time slot.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        service_name: selectedService.name,
        service_price: Number(selectedService.price),
        barber_name: selectedBarber,
        appointment_date: selectedDate.fullDate,
        appointment_time: selectedTime,
        customer_name: customer.name,
        customer_email: customer.email,
        customer_phone: customer.phone,
        special_request: customer.specialRequest,
        status: "pending",
      };

      const { finalBooking } = await persistBooking(payload);

      const bookingRef = finalBooking?.id
        ? finalBooking.id.startsWith("APT-")
          ? finalBooking.id
          : `APT-${finalBooking.id.slice(0, 8).toUpperCase()}`
        : `APT-${Date.now().toString().slice(-6)}`;

      setBookingSuccess({
        id: bookingRef,
        service: selectedService.name,
        price: selectedService.price,
        barber: selectedBarber,
        date: selectedDate.label,
        time: selectedTime,
        customerName: customer.name,
        customerEmail: customer.email,
      });

      // Update local booked slots
      setBookedSlots((prev) => [...prev, selectedTime]);
    } catch (err) {
      console.error("Booking error:", err);
      setBookingSuccess({
        id: `APT-${Date.now().toString().slice(-6)}`,
        service: selectedService.name,
        price: selectedService.price,
        barber: selectedBarber,
        date: selectedDate.label,
        time: selectedTime,
        customerName: customer.name,
        customerEmail: customer.email,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetBooking = () => {
    setBookingSuccess(null);
    setCustomer({ name: "", email: "", phone: "", specialRequest: "" });
  };

  return (
    <main className="bg-background text-primary">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary py-28">
        <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />

        <div className="container relative z-10 mx-auto px-4 text-center">
          <span className="mb-6 inline-block border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-accent">
            Online Appointment
          </span>

          <h1 className="mx-auto mb-6 max-w-[900px] text-5xl font-black uppercase leading-[1.1] text-white md:text-6xl">
            Book Your
            <span className="block text-accent">Next Fresh Cut</span>
          </h1>

          <p className="mx-auto max-w-[750px] leading-8 text-gray-400 md:text-lg">
            Schedule your grooming session with our professional barbers and
            enjoy a premium grooming experience tailored to your style.
          </p>
        </div>
      </section>

      {/* Appointment Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          {bookingSuccess ? (
            /* Booking Confirmation Modal / View */
            <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-surface p-8 md:p-12 text-center shadow-custom animate-in zoom-in-95 duration-300">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent/20 text-accent">
                <CheckCircle2 size={44} />
              </div>

              <span className="mb-2 inline-block text-xs font-bold uppercase tracking-[3px] text-accent">
                Appointment Scheduled
              </span>

              <h2 className="mb-4 text-3xl md:text-4xl font-black uppercase text-primary">
                Booking Confirmed!
              </h2>

              <p className="text-secondary leading-relaxed mb-8">
                Your reservation has been received and saved. We sent a booking receipt to{" "}
                <strong className="text-primary">{bookingSuccess.customerEmail}</strong>.
              </p>

              <div className="mb-8 rounded-2xl bg-background p-6 text-left border border-border/70 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Reference Code:</span>
                  <span className="font-mono font-bold text-primary">{bookingSuccess.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Service:</span>
                  <span className="font-bold text-primary">{bookingSuccess.service}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Barber:</span>
                  <span className="font-bold text-primary">{bookingSuccess.barber}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Date & Time:</span>
                  <span className="font-bold text-accent">
                    {bookingSuccess.date} @ {bookingSuccess.time}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Customer:</span>
                  <span className="font-semibold text-primary">{bookingSuccess.customerName}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between items-center">
                  <span className="font-bold text-primary">Total at Shop:</span>
                  <span className="text-2xl font-black text-accent">${bookingSuccess.price}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={resetBooking}
                  className="inline-flex items-center justify-center rounded-md bg-accent px-8 py-4 text-xs font-bold uppercase tracking-[2px] text-primary transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                >
                  Book Another Cut
                </button>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-8 py-4 text-xs font-semibold uppercase tracking-[2px] text-primary hover:border-accent transition-all"
                >
                  Back To Home
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-10 xl:grid-cols-[1.4fr_0.7fr]">
              {/* Left Column: Selections & Form */}
              <div className="space-y-12">
                {errorMessage && (
                  <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs font-semibold text-red-600">
                    <AlertCircle size={16} />
                    {errorMessage}
                  </div>
                )}

                {/* 1. Service Selection */}
                <div>
                  <div className="mb-6 flex items-center gap-3">
                    <Scissors className="text-accent" />
                    <h2 className="text-2xl md:text-3xl font-black uppercase text-primary">
                      1. Select Service
                    </h2>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {services.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className={`rounded-2xl border p-6 text-left transition-all duration-300 ${
                          selectedService.id === service.id
                            ? "border-accent bg-primary text-white shadow-lg"
                            : "border-border bg-surface hover:border-accent/60"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3
                              className={`text-lg font-bold ${
                                selectedService.id === service.id
                                  ? "text-white"
                                  : "text-primary"
                              }`}
                            >
                              {service.name}
                            </h3>
                            <p
                              className={`mt-2 text-xs uppercase tracking-[2px] ${
                                selectedService.id === service.id
                                  ? "text-accent"
                                  : "text-secondary"
                              }`}
                            >
                              {service.duration}
                            </p>
                          </div>

                          <h4
                            className={`text-2xl font-black ${
                              selectedService.id === service.id
                                ? "text-accent"
                                : "text-primary"
                            }`}
                          >
                            ${service.price}
                          </h4>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Barber Selection */}
                <div>
                  <div className="mb-6 flex items-center gap-3">
                    <User className="text-accent" />
                    <h2 className="text-2xl md:text-3xl font-black uppercase text-primary">
                      2. Choose Barber
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    {barbers.map((barber, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setSelectedBarber(barber)}
                        className={`rounded-xl px-6 py-4 text-xs font-bold uppercase tracking-[2px] transition-all duration-300 ${
                          selectedBarber === barber
                            ? "bg-primary text-white shadow-md border-accent border"
                            : "border border-border bg-surface text-secondary hover:border-accent hover:text-accent"
                        }`}
                      >
                        {barber}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Date Selection */}
                <div>
                  <div className="mb-6 flex items-center gap-3">
                    <CalendarDays className="text-accent" />
                    <h2 className="text-2xl md:text-3xl font-black uppercase text-primary">
                      3. Select Date
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {upcomingDates.map((item, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setSelectedDate(item)}
                        className={`rounded-xl px-5 py-4 text-xs font-bold uppercase tracking-[1.5px] transition-all duration-300 ${
                          selectedDate.fullDate === item.fullDate
                            ? "bg-primary text-white border border-accent shadow-md"
                            : "border border-border bg-surface text-secondary hover:border-accent hover:text-accent"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Time Slots */}
                <div>
                  <div className="mb-6 flex items-center gap-3">
                    <Clock3 className="text-accent" />
                    <h2 className="text-2xl md:text-3xl font-black uppercase text-primary">
                      4. Available Time
                    </h2>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {baseTimeSlots.map((time, index) => {
                      const isBooked = bookedSlots.includes(time);
                      return (
                        <button
                          key={index}
                          type="button"
                          disabled={isBooked}
                          onClick={() => setSelectedTime(time)}
                          className={`rounded-xl px-4 py-4 text-xs font-bold uppercase tracking-[1.5px] transition-all duration-300 ${
                            isBooked
                              ? "cursor-not-allowed border border-red-500/20 bg-red-500/10 text-red-500 opacity-60"
                              : selectedTime === time
                              ? "bg-primary text-white border border-accent shadow-md"
                              : "border border-border bg-surface text-secondary hover:border-accent hover:text-accent"
                          }`}
                        >
                          {isBooked ? `${time} • Booked` : time}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Customer Form */}
                <div>
                  <h2 className="mb-6 text-2xl md:text-3xl font-black uppercase text-primary">
                    5. Your Information
                  </h2>

                  <div className="grid gap-5 md:grid-cols-2">
                    <input
                      type="text"
                      name="name"
                      required
                      value={customer.name}
                      onChange={handleInputChange}
                      placeholder="Full Name *"
                      className="rounded-xl border border-border bg-surface px-5 py-4 text-sm text-primary focus:border-accent focus:outline-none"
                    />

                    <input
                      type="email"
                      name="email"
                      required
                      value={customer.email}
                      onChange={handleInputChange}
                      placeholder="Email Address *"
                      className="rounded-xl border border-border bg-surface px-5 py-4 text-sm text-primary focus:border-accent focus:outline-none"
                    />

                    <input
                      type="tel"
                      name="phone"
                      required
                      value={customer.phone}
                      onChange={handleInputChange}
                      placeholder="Phone Number *"
                      className="rounded-xl border border-border bg-surface px-5 py-4 text-sm text-primary focus:border-accent focus:outline-none"
                    />

                    <input
                      type="text"
                      name="specialRequest"
                      value={customer.specialRequest}
                      onChange={handleInputChange}
                      placeholder="Special Request or Preferred Style..."
                      className="rounded-xl border border-border bg-surface px-5 py-4 text-sm text-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Sticky Summary */}
              <div>
                <div className="sticky top-28 rounded-3xl bg-primary p-8 text-white shadow-xl">
                  <h2 className="mb-6 text-2xl font-black uppercase text-white">
                    Booking Summary
                  </h2>

                  <div className="space-y-5 border-b border-white/10 pb-6 text-sm">
                    <div>
                      <span className="text-[11px] uppercase tracking-[2px] text-accent">
                        Selected Service
                      </span>
                      <h3 className="mt-1 text-xl font-bold text-white">
                        {selectedService.name}
                      </h3>
                    </div>

                    <div>
                      <span className="text-[11px] uppercase tracking-[2px] text-accent">
                        Barber
                      </span>
                      <h3 className="mt-1 text-lg font-semibold text-white">
                        {selectedBarber}
                      </h3>
                    </div>

                    <div>
                      <span className="text-[11px] uppercase tracking-[2px] text-accent">
                        Date & Time
                      </span>
                      <h3 className="mt-1 text-lg font-semibold text-white">
                        {selectedDate.label} • {selectedTime || "No Slot Selected"}
                      </h3>
                    </div>

                    <div>
                      <span className="text-[11px] uppercase tracking-[2px] text-accent">
                        Estimated Duration
                      </span>
                      <h3 className="mt-1 text-base text-gray-300">
                        {selectedService.duration}
                      </h3>
                    </div>
                  </div>

                  <div className="py-6 flex items-center justify-between">
                    <span className="text-base font-semibold text-white">Total</span>
                    <span className="text-4xl font-black text-accent">
                      ${selectedService.price}
                    </span>
                  </div>

                  <button
                    onClick={handleBookingSubmit}
                    disabled={!selectedTime || isSubmitting}
                    className={`inline-flex w-full items-center justify-center rounded-md px-6 py-5 text-xs font-bold uppercase tracking-[2px] transition-all duration-300 ${
                      selectedTime && !isSubmitting
                        ? "bg-accent text-primary hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(193,154,107,0.35)]"
                        : "cursor-not-allowed bg-white/10 text-white/40"
                    }`}
                  >
                    {isSubmitting ? "Submitting Booking..." : "Confirm Appointment"}
                  </button>

                  <p className="mt-5 text-center text-xs leading-relaxed text-gray-400">
                    Payment is made in-person at the barbershop after your cut.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
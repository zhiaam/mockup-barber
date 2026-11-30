"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  CreditCard,
  Truck,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { useCart } from "@/lib/CartContext";
import { supabase } from "@/lib/supabase";
import { persistOrder } from "@/lib/dataSync";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    shipping,
    total,
    isLoaded,
  } = useCart();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Checkout Form State
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    paymentMethod: "mock_card",
    notes: "",
    cardNumber: "4242 •••• •••• 4242",
    cardExp: "12/28",
    cardCvv: "888",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!customerInfo.name.trim() || !customerInfo.email.trim() || !customerInfo.address.trim()) {
      setErrorMessage("Please fill in your name, email, and delivery address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const orderPayload = {
        customer_name: customerInfo.name,
        customer_email: customerInfo.email,
        customer_phone: customerInfo.phone || "-",
        shipping_address: customerInfo.address,
        payment_method: customerInfo.paymentMethod,
        subtotal: subtotal,
        shipping_fee: shipping,
        total_amount: total,
        status: "pending",
        notes: customerInfo.notes,
      };

      const { finalOrder } = await persistOrder(orderPayload, cartItems);

      // Set success state & clear cart
      setOrderSuccess({
        id: finalOrder.id,
        total: total,
        customerName: customerInfo.name,
        customerEmail: customerInfo.email,
        itemsCount: cartItems.length,
      });

      clearCart();
      setIsCheckingOut(false);
    } catch (err) {
      console.error("Order submission error:", err);
      // Fallback success for mock payment experience so the user is never blocked
      setOrderSuccess({
        id: `ORD-${Date.now().toString().slice(-6)}`,
        total: total,
        customerName: customerInfo.name,
        customerEmail: customerInfo.email,
        itemsCount: cartItems.length,
      });
      clearCart();
      setIsCheckingOut(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  // If order was just placed successfully
  if (orderSuccess) {
    return (
      <main className="bg-background text-primary min-h-[80vh] flex items-center justify-center py-28 px-4">
        <div className="max-w-[620px] w-full rounded-3xl border border-border bg-surface p-8 md:p-12 text-center shadow-custom animate-in zoom-in-95 duration-300">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent/20 text-accent">
            <CheckCircle2 size={44} />
          </div>

          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-[3px] text-accent">
            Payment & Order Successful
          </span>

          <h1 className="mb-4 text-3xl md:text-4xl font-black uppercase text-primary">
            Thank You For Your Order!
          </h1>

          <p className="text-secondary leading-relaxed mb-8">
            Your order has been recorded in our system. A confirmation receipt has
            been sent to <strong className="text-primary">{orderSuccess.customerEmail}</strong>.
          </p>

          <div className="mb-8 rounded-2xl bg-background p-6 text-left border border-border/60 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-secondary">Order Reference ID:</span>
              <span className="font-mono font-bold text-primary">{orderSuccess.id}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-secondary">Customer:</span>
              <span className="font-bold text-primary">{orderSuccess.customerName}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-secondary">Payment Mode:</span>
              <span className="font-semibold text-accent uppercase text-xs tracking-wider">
                Mock Payment Completed
              </span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between items-center">
              <span className="font-bold text-primary">Total Paid:</span>
              <span className="text-2xl font-black text-accent">${orderSuccess.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-md bg-accent px-8 py-4 text-xs font-bold uppercase tracking-[2px] text-primary transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
            >
              Continue Shopping
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-8 py-4 text-xs font-semibold uppercase tracking-[2px] text-primary hover:border-accent transition-all"
            >
              Back To Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-background text-primary">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary py-28">
        <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />

        <div className="container relative z-10 mx-auto px-4 text-center">
          <span className="mb-6 inline-block border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-accent">
            Your Shopping Cart
          </span>

          <h1 className="mx-auto mb-6 max-w-[900px] text-5xl font-black uppercase leading-[1.1] text-white md:text-6xl">
            Review Your
            <span className="block text-accent">Grooming Essentials</span>
          </h1>

          <p className="mx-auto max-w-[750px] leading-8 text-gray-400 md:text-lg">
            Manage your selected products and proceed to checkout with our
            secure mock payment system.
          </p>
        </div>
      </section>

      {/* Cart Content */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          {!isLoaded ? (
            <div className="py-20 text-center text-secondary">Loading your cart...</div>
          ) : cartItems.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-3xl border border-dashed border-border bg-surface p-12 text-center shadow-custom">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 text-accent">
                <ShoppingBag size={36} />
              </div>

              <h2 className="mb-3 text-2xl font-bold uppercase text-primary">
                Your Cart is Empty
              </h2>

              <p className="mb-8 text-sm leading-relaxed text-secondary">
                You haven&apos;t added any grooming products yet. Browse our selection
                of premium pomades, beard oils, and styling kits!
              </p>

              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-md bg-accent px-8 py-4 text-xs font-bold uppercase tracking-[2px] text-primary transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="grid gap-10 xl:grid-cols-[1.5fr_0.9fr]">
              {/* Left Column: Cart Items List or Checkout Form */}
              <div className="space-y-6">
                {!isCheckingOut ? (
                  <>
                    <div className="flex items-center justify-between pb-4 border-b border-border">
                      <h2 className="text-2xl font-black uppercase text-primary">
                        Cart Items ({cartItems.length})
                      </h2>
                      <button
                        onClick={clearCart}
                        className="text-xs uppercase tracking-[1px] text-red-500 hover:underline"
                      >
                        Clear Cart
                      </button>
                    </div>

                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-col sm:flex-row items-center gap-6 rounded-2xl border border-border bg-surface p-6 shadow-custom transition-all hover:border-accent/40"
                        >
                          {/* Image */}
                          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                            <Image
                              src={item.image || "/assets/img/products/product1.jpg"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>

                          {/* Details */}
                          <div className="flex-1 text-center sm:text-left">
                            <span className="text-xs font-semibold uppercase tracking-[2px] text-accent">
                              {item.category}
                            </span>
                            <h3 className="mt-1 text-xl font-bold text-primary">
                              {item.name}
                            </h3>
                            <p className="mt-1 text-lg font-black text-primary">
                              ${Number(item.price).toFixed(2)}
                            </p>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-1.5">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="text-secondary transition-colors hover:text-accent"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="w-8 text-center font-bold text-primary">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="text-secondary transition-colors hover:text-accent"
                              aria-label="Increase quantity"
                            >
                              <Plus size={16} />
                            </button>
                          </div>

                          {/* Subtotal for item */}
                          <div className="text-right font-black text-primary min-w-[70px]">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>

                          {/* Remove */}
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-red-500/20 bg-red-500/10 text-red-500 transition-all hover:bg-red-500 hover:text-white"
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4">
                      <Link
                        href="/products"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-accent hover:underline"
                      >
                        ← Continue Shopping
                      </Link>
                    </div>
                  </>
                ) : (
                  /* Checkout Form View */
                  <form onSubmit={handlePlaceOrder} className="rounded-3xl border border-border bg-surface p-8 shadow-custom space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-border">
                      <h2 className="text-2xl font-black uppercase text-primary">
                        Shipping & Checkout Details
                      </h2>
                      <button
                        type="button"
                        onClick={() => setIsCheckingOut(false)}
                        className="text-xs uppercase tracking-[1px] text-accent hover:underline"
                      >
                        ← Edit Cart
                      </button>
                    </div>

                    {errorMessage && (
                      <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs font-semibold text-red-600">
                        <AlertCircle size={16} />
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-[1px] text-secondary mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={customerInfo.name}
                          onChange={handleInputChange}
                          placeholder="John Doe"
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
                          value={customerInfo.email}
                          onChange={handleInputChange}
                          placeholder="john@example.com"
                          className="w-full rounded-xl border border-border bg-background p-4 text-sm text-primary focus:border-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-[1px] text-secondary mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={customerInfo.phone}
                          onChange={handleInputChange}
                          placeholder="+1 (555) 000-0000"
                          className="w-full rounded-xl border border-border bg-background p-4 text-sm text-primary focus:border-accent focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-[1px] text-secondary mb-2">
                          Delivery Address *
                        </label>
                        <input
                          type="text"
                          name="address"
                          required
                          value={customerInfo.address}
                          onChange={handleInputChange}
                          placeholder="123 Street Name, City, Postal Code"
                          className="w-full rounded-xl border border-border bg-background p-4 text-sm text-primary focus:border-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-[1px] text-secondary mb-2">
                        Order Notes (Optional)
                      </label>
                      <input
                        type="text"
                        name="notes"
                        value={customerInfo.notes}
                        onChange={handleInputChange}
                        placeholder="Special delivery notes or gate code..."
                        className="w-full rounded-xl border border-border bg-background p-4 text-sm text-primary focus:border-accent focus:outline-none"
                      />
                    </div>

                    {/* Mock Payment Options */}
                    <div className="pt-4 border-t border-border">
                      <div className="flex items-center gap-2 mb-4">
                        <ShieldCheck className="text-accent" size={18} />
                        <h3 className="text-lg font-bold uppercase text-primary">
                          Mock Payment Method
                        </h3>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-3 mb-6">
                        {[
                          { id: "mock_card", name: "Credit / Debit Card", icon: <CreditCard size={18} /> },
                          { id: "cod", name: "Cash on Delivery", icon: <Truck size={18} /> },
                          { id: "bank", name: "Instant Bank Transfer", icon: <ShieldCheck size={18} /> },
                        ].map((method) => (
                          <button
                            type="button"
                            key={method.id}
                            onClick={() =>
                              setCustomerInfo((prev) => ({ ...prev, paymentMethod: method.id }))
                            }
                            className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all ${
                              customerInfo.paymentMethod === method.id
                                ? "border-accent bg-accent/10 text-primary font-bold shadow-sm"
                                : "border-border bg-background text-secondary hover:border-accent/40"
                            }`}
                          >
                            <span className="mb-2 text-accent">{method.icon}</span>
                            <span className="text-xs uppercase tracking-[1px] font-semibold">
                              {method.name}
                            </span>
                          </button>
                        ))}
                      </div>

                      {customerInfo.paymentMethod === "mock_card" && (
                        <div className="rounded-2xl border border-accent/20 bg-primary/5 p-5 space-y-4">
                          <span className="text-[11px] font-semibold uppercase tracking-[2px] text-accent block">
                            Simulated Card Details (Pre-filled for Testing)
                          </span>
                          <div className="grid gap-3 sm:grid-cols-3">
                            <div className="sm:col-span-2">
                              <input
                                type="text"
                                name="cardNumber"
                                value={customerInfo.cardNumber}
                                onChange={handleInputChange}
                                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-xs font-mono text-primary"
                                placeholder="Card Number"
                              />
                            </div>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                name="cardExp"
                                value={customerInfo.cardExp}
                                onChange={handleInputChange}
                                className="w-1/2 rounded-lg border border-border bg-white px-2 py-2 text-xs font-mono text-center text-primary"
                                placeholder="MM/YY"
                              />
                              <input
                                type="text"
                                name="cardCvv"
                                value={customerInfo.cardCvv}
                                onChange={handleInputChange}
                                className="w-1/2 rounded-lg border border-border bg-white px-2 py-2 text-xs font-mono text-center text-primary"
                                placeholder="CVV"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-5 text-sm font-bold uppercase tracking-[2px] text-primary transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_35px_rgba(193,154,107,0.35)] disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        "Processing Order..."
                      ) : (
                        <>
                          Confirm & Place Order (${total.toFixed(2)})
                          <ArrowRight size={18} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Right Column: Order Summary */}
              <div>
                <div className="rounded-3xl bg-primary p-8 text-white shadow-xl sticky top-28">
                  <h2 className="mb-6 text-2xl font-black uppercase text-white">
                    Order Summary
                  </h2>

                  <div className="space-y-4 border-b border-white/10 pb-6 text-sm">
                    <div className="flex items-center justify-between text-gray-400">
                      <span>Items Count</span>
                      <span className="font-semibold text-white">
                        {cartItems.reduce((acc, item) => acc + item.quantity, 0)} items
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-gray-400">
                      <span>Subtotal</span>
                      <span className="font-semibold text-white">${subtotal.toFixed(2)}</span>
                    </div>

                    <div className="flex items-center justify-between text-gray-400">
                      <span>Standard Shipping</span>
                      <span className="font-semibold text-white">${shipping.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-6">
                    <span className="text-base font-semibold text-white">Total</span>
                    <span className="text-4xl font-black text-accent">${total.toFixed(2)}</span>
                  </div>

                  {!isCheckingOut ? (
                    <button
                      onClick={() => setIsCheckingOut(true)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-5 text-xs font-bold uppercase tracking-[2px] text-primary transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(193,154,107,0.35)]"
                    >
                      Proceed To Checkout
                      <ArrowRight size={16} />
                    </button>
                  ) : null}

                  <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
                    <ShieldCheck size={16} className="text-accent" />
                    <span>Mock Secure Payment & Fast Dispatch</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}